import { generateLocaleAssets } from './scripts/build-locales.js';
import { generateBlogAssets } from './scripts/build-blog-assets.js';
import { defineConfig } from "vite";
import middleware from './middleware.js';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createContactHandler } from './server/contact-handler.js';
import { validateCreatorApplication } from './server/creator-application.js';

const redirects = (server) => {
  server.middlewares.use((request, response, next) => {
    const result = middleware(new Request(new URL(request.url, 'http://localhost')));
    const location = result.headers.get('location');
    if (!location) return next();
    const target = new URL(location);
    response.writeHead(result.status, { Location: target.pathname + target.search });
    response.end();
  });
};

const contactApi = process.env.QUICKKOL_CONTACT_LOCAL_URL || 'http://127.0.0.1:4178';

function previewCreatorApplications(server) {
  let directory;
  const submit = createContactHandler(async (application) => {
    if (!directory) directory = mkdtemp(join(tmpdir(), 'quickkol-creator-applications-'));
    await writeFile(join(await directory, application.requestId + '.json'), JSON.stringify(application, null, 2), { mode: 0o600, flag: 'wx' });
  }, { local: true, validate: validateCreatorApplication });
  server.middlewares.use('/api/creator-application', submit);
}

export default defineConfig({
  server: { proxy: { '/api/contact': contactApi } },
  preview: { proxy: { '/api/contact': contactApi } },
  plugins: [{ name: 'blog-assets', async configResolved() { await generateBlogAssets(); await generateLocaleAssets(); } }, { name: 'site-redirects', configureServer: redirects, configurePreviewServer: redirects }, { name: 'creator-application-preview', configureServer: previewCreatorApplications, configurePreviewServer: previewCreatorApplications }],
  build: {
    manifest: true,
    rollupOptions: {
      input: { main: "index.html", privacy: "privacy.html", terms: "terms.html" },
    },
  },
});
