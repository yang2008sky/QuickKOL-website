import { next } from '@vercel/functions';

export const config = {
  matcher: ['/en/:path*', '/zh/:path*', '/vi/:path*', '/id/:path*', '/hi/:path*', '/bn/:path*', '/ja/:path*', '/ko/:path*', '/de/:path*', '/fr/:path*', '/es/:path*', '/pt/:path*', '/blog/:path*', '/tools/:path*', '/about/:path*', '/pricing/:path*', '/creators/:path*', '/contact/:path*', '/faq/:path*', '/privacy-policy/:path*', '/index.html'],
};

export default function middleware(request) {
  const url = new URL(request.url);
  const original = url.href;
  url.pathname = url.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  url.pathname = url.pathname.replace(/\/index\.html$/, '/');
  url.pathname = url.pathname.replace(/^\/(vi|id|hi|bn|ja|ko|de|fr|es|pt)$/, '/$1/');
  url.pathname = url.pathname.replace(/^(\/zh)?\/privacy-policy\/?$/, '$1/privacy.html');
  if (/^\/zh\/tools\/invoice-generator\/?$/.test(url.pathname)) url.pathname = '/tools/invoice-generator/';
  if (/^\/(?:(?:zh|vi|id|hi|bn|ja|ko|de|fr|es|pt)(?:\/|$))?(?:blog(?:\/|$)|tools\/|about\/?$|pricing\/?$|creators\/?$|contact\/?$|faq\/?$|$)/.test(url.pathname)
      && !url.pathname.endsWith('/') && !url.pathname.split('/').pop().includes('.')) {
    url.pathname += '/';
  }
  const page = url.searchParams.get('page');
  if (/^\/(?:(?:zh|vi|id|hi|bn|ja|ko|de|fr|es|pt)\/)?blog\/(?:topic\/[a-z-]+\/)?$/.test(url.pathname) && /^[1-9]\d*$/.test(page || '')) {
    if (page !== '1') url.pathname += `page/${page}/`;
    url.searchParams.delete('page');
  }
  if (url.href !== original) return Response.redirect(url, 308);
  return next();
}
