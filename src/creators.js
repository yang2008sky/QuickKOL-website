import './creators.css';
import { applyTranslations, initI18n, loadLocale, localizeCopy as copy, setPageLocale } from './i18n.js';
import { renderCreatorsBrandWall } from './creators-brand-wall.js';
import { mountCreatorCountryPicker } from './creator-country-picker.js';
import { mountCreatorPlatformPicker, renderCreatorPlatformIcon, renderCreatorPlatformPicker } from './creator-platform-picker.js';
import { isCreatorProfileUrl, maxCreatorProfiles, maxCreatorProfileUrlLength } from './creator-profile-fields.js';

const arrow = '<i class="ph ph-arrow-right" aria-hidden="true"></i>';
const creatorExamples = [
  ['Maya Rao', 'left top', ['Instagram', 'TikTok', 'YouTube']],
  ['Alex Kim', 'right top', ['YouTube', 'Facebook']],
  ['Nia James', 'left bottom', ['TikTok', 'Instagram']],
  ['Leo Ruiz', 'right bottom', ['Facebook', 'Instagram', 'YouTube']],
];
const creatorBrandCategories = [
  ['laptop', '科技', 'Tech'],
  ['sparkle', '美妆', 'Beauty'],
  ['t-shirt', '时尚', 'Fashion'],
  ['cpu', 'AI', 'AI'],
];

export function mountCreators(initialLocale) {
  const main = document.querySelector('#main');
  const header = document.querySelector('[data-header]');
  const languageButton = header.querySelector('[data-language]');
  const languageMenu = header.querySelector('[data-language-menu]');
  const mobileButton = header.querySelector('[data-menu]');
  const mobileMenu = header.querySelector('[data-mobile-nav]');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  let requestId;
  let previousPayload;
  let sending = false;
  let profileId = 0;

  initI18n(initialLocale);
  main.classList.add('creators-page');
  document.querySelectorAll('header a[href^="#"], footer a[href^="#"]').forEach(link => link.setAttribute('href', '/' + link.getAttribute('href')));
  document.querySelector('.footer-back-to-top').setAttribute('href', '#main');
  document.querySelector('.site-footer').classList.add('is-visible');
  document.querySelector('[data-start]').addEventListener('click', () => { window.location.href = 'https://app.quickkol.com/en/login'; });

  document.title = copy('达人合作 | QuickKOL', 'For Creators | QuickKOL');
  document.querySelector('meta[name="description"]').content = copy(
    '提交达人资料，让品牌在 QuickKOL 找到你，获得适合你的品牌合作推荐。',
    'Submit your creator profile so brands can find you and QuickKOL can recommend you for relevant campaigns.',
  );

  const profileRow = () => `
    <div class="creators-profile-row">
      ${renderCreatorPlatformPicker(`creator-platform-${++profileId}`)}
      <input data-profile-url type="url" required maxlength="${maxCreatorProfileUrlLength}" placeholder="https://…" aria-label="${copy('社媒账号链接', 'Social profile URL')}" aria-describedby="creator-profile-error" />
      <button data-remove-profile type="button" class="creators-remove-profile" aria-label="${copy('移除此账号', 'Remove profile')}" hidden><i class="ph ph-x" aria-hidden="true"></i></button>
    </div>`;

  main.innerHTML = `
    <section class="creators-hero" aria-labelledby="creators-title">
      <div class="creators-hero-copy">
        <h1 id="creators-title">${copy('让合适的品牌<span>找到你</span>', 'Get discovered by<br><span>the right brands.</span>')}</h1>
        <p>${copy('品牌用 QuickKOL 寻找合作达人。分享你的资料，让合适的团队发现你的作品并联系你。', 'Brands use QuickKOL to find creators for campaigns. Share your profile so teams can discover your work and reach out.')}</p>
        <a class="button button-primary" href="#creator-application">${copy('提交达人资料', 'Submit your profile')} ${arrow}</a>
      </div>
      <figure class="creators-hero-visual" role="img" aria-label="${copy('四位虚构创作者各自拥有不同的社媒账号，并通过 QuickKOL 与科技、美妆、时尚和 AI 等行业的品牌建立联系。', 'Four fictional creator profiles illustrate how QuickKOL connects creators across social platforms with tech, beauty, fashion and AI brands.')}">
        <div class="creators-hero-network">
          <div class="creators-hero-group creators-hero-people">
            <span class="creators-hero-label">${copy('内容创作者', 'Content creators')}</span>
            <ul>
              ${creatorExamples.map(([name, position, platforms]) => `
                <li>
                  <span class="creators-hero-avatar" style="--avatar-position: ${position}" aria-hidden="true"></span>
                  <div>
                    <strong>${name}</strong>
                    <div class="creators-hero-platforms">
                      ${platforms.map(platform => `<span title="${platform}">${renderCreatorPlatformIcon(platform)}</span>`).join('')}
                    </div>
                  </div>
                </li>`).join('')}
            </ul>
          </div>
          <div class="creators-hero-hub">
            <img src="/assets/quickkol-logo.svg" alt="" width="36" height="36" />
            <strong>QuickKOL</strong>
          </div>
          <div class="creators-hero-group creators-hero-brands">
            <span class="creators-hero-label">${copy('品牌方', 'Brands')}</span>
            <ul>
              ${creatorBrandCategories.map(([icon, zh, en]) => `<li><i class="ph ph-${icon}" aria-hidden="true"></i><strong>${copy(zh, en)}</strong></li>`).join('')}
            </ul>
          </div>
        </div>
      </figure>
    </section>

    ${renderCreatorsBrandWall()}

    <section class="creators-benefits" aria-labelledby="creator-benefits-title">
      <h2 id="creator-benefits-title">${copy('两种方式，连接品牌', 'Two ways to connect with brands')}</h2>
      <div class="creators-benefit-grid">
        <article>
          <i class="ph ph-magnifying-glass" aria-hidden="true"></i>
          <div><h3>${copy('让品牌主动找到你', 'Be found through brand search')}</h3>
          <p>${copy('资料通过审核后，品牌可按内容领域和市场找到你，并直接联系你。', 'After approval, brands can find you by niche and market and reach out directly.')}</p></div>
        </article>
        <article>
          <i class="ph ph-handshake" aria-hidden="true"></i>
          <div><h3>${copy('获得 QuickKOL 主动推荐', 'Get recommended by QuickKOL')}</h3>
          <p>${copy('当品牌活动与你的内容和受众匹配时，QuickKOL 会向品牌推荐你。', 'QuickKOL recommends you when a brand’s campaign fits your content and audience.')}</p></div>
        </article>
      </div>
    </section>

    <section class="creators-application" id="creator-application" aria-labelledby="creator-form-title">
      <div class="creators-form-intro">
        <span class="creators-form-icon" aria-hidden="true"><i class="ph ph-identification-card"></i></span>
        <h2 id="creator-form-title">${copy('分享你的达人资料', 'Tell us about your work')}</h2>
        <p>${copy('先填常用的社媒主页和联系邮箱。报价和合作偏好可以帮助 QuickKOL 判断哪些需求适合你。', 'Start with your social profiles and contact email. Your rates and preferences help QuickKOL identify briefs that fit your work.')}</p>
      </div>
      <div class="creators-form-card">
        <form aria-labelledby="creator-form-title" action="/api/creator-application" method="post">
          <fieldset class="creators-fields creators-form-section">
            <legend><i class="ph ph-user-circle" aria-hidden="true"></i>${copy('联系信息', 'Contact details')}</legend>
            <label>${copy('姓名或昵称', 'Name or nickname')} <span aria-hidden="true">*</span><input name="name" autocomplete="name" required maxlength="100" /></label>
            <label>${copy('联系邮箱', 'Contact email')} <span aria-hidden="true">*</span><input type="email" name="email" autocomplete="email" required maxlength="254" placeholder="you@example.com" /></label>
            <div class="creators-country" data-country-picker>
              <label for="creator-country" id="creator-country-label">${copy('所在国家或地区', 'Country or region')} <span aria-hidden="true">*</span></label>
              <input id="creator-country" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="creator-country-options" autocomplete="off" placeholder="${copy('搜索国家或地区', 'Search countries or regions')}" required />
              <span data-country-flag class="creators-country-flag" aria-hidden="true" hidden></span>
              <i class="ph ph-caret-down" aria-hidden="true"></i>
              <ul class="creators-picker-list" id="creator-country-options" role="listbox" aria-labelledby="creator-country-label" hidden></ul>
              <p role="status" hidden>${copy('没有找到匹配的国家或地区。', 'No countries or regions found.')}</p>
            </div>
            <label>${copy('内容领域', 'Content niche')} <small>${copy('选填', 'Optional')}</small><input name="niche" maxlength="160" placeholder="${copy('例如：科技测评、生活方式', 'e.g. Tech reviews, lifestyle')}" /></label>
          </fieldset>
            <fieldset class="creators-profiles creators-form-section">
              <legend><i class="ph ph-globe" aria-hidden="true"></i>${copy('社媒账号', 'Social profiles')} <span aria-hidden="true">*</span></legend>
              <div data-profile-rows>${profileRow()}</div>
              <p id="creator-profile-error" class="creators-form-error" role="alert"></p>
              <button type="button" class="creators-add-profile" data-add-profile><i class="ph ph-plus" aria-hidden="true"></i> ${copy('添加社媒链接', 'Add social profile')}</button>
            </fieldset>
          <fieldset class="creators-fields creators-form-section">
            <legend><i class="ph ph-handshake" aria-hidden="true"></i>${copy('合作信息', 'Collaboration details')}</legend>
            <label class="creators-full-field">${copy('合作报价', 'Collaboration rates')} <small>${copy('选填', 'Optional')}</small><input name="rates" maxlength="200" placeholder="${copy('例如：一条短视频 USD 500', 'e.g. USD 500 for a short video')}" /></label>
            <label class="creators-full-field">${copy('合作偏好和补充说明', 'Collaboration preferences')} <small>${copy('选填', 'Optional')}</small><textarea name="collaboration" rows="3" maxlength="1200" placeholder="${copy('例如：合作形式、感兴趣的品牌类型、档期或作品集链接', 'e.g. Formats, brand categories, availability or portfolio links')}"></textarea></label>
          </fieldset>
          <div class="creators-form-actions">
            <div class="creators-form-permission">
              <label class="creators-consent"><input type="checkbox" name="consent" value="yes" required /><span>${copy('我同意 QuickKOL 审核资料，并向匹配的品牌分享我的资料和联系方式。', 'I agree to QuickKOL reviewing and sharing my profile and contact details with relevant brands.')}</span></label>
            </div>
            <button class="button button-primary" type="submit"><span>${copy('提交', 'Submit')}</span> ${arrow}</button>
          </div>
          <label class="creators-trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" /></label>
          <p class="creators-form-error" role="alert"></p>
        </form>
        <div class="creators-form-success" hidden>
          <i class="ph ph-check-circle" aria-hidden="true"></i>
          <h3 tabindex="-1">${copy('资料已提交', 'Profile submitted')}</h3>
          <p>${local
            ? copy('测试资料已保存在本机。', 'Your test application was saved on this device.')
            : copy('QuickKOL 会审核你的资料。如需补充信息，我们会通过联系邮箱通知你。', 'QuickKOL will review your application and email you if we need any more details.')}</p>
        </div>
      </div>
    </section>`;

  const form = main.querySelector('form');
  const error = form.querySelector(':scope > [role="alert"]');
  const submit = form.querySelector('button[type="submit"]');
  const countryPicker = form.querySelector('[data-country-picker]');
  const country = countryPicker.querySelector('input');
  mountCreatorCountryPicker(countryPicker, initialLocale);
  const rows = form.querySelector('[data-profile-rows]');
  const profileError = form.querySelector('#creator-profile-error');
  const addProfile = form.querySelector('[data-add-profile]');
  mountCreatorPlatformPicker(rows.querySelector('.creators-platform-picker'));

  function validateProfiles() {
    const seen = new Set();
    let invalidField;
    let message = '';
    const profiles = [...rows.children].map(row => {
      const input = row.querySelector('[data-profile-url]');
      const url = input.value.trim();
      const issue = seen.has(url) && url
        ? copy('此链接已添加，请输入其他账号链接。', 'This link is already added. Enter a different profile URL.')
        : url && !isCreatorProfileUrl(url)
          ? copy('请输入完整的 HTTPS 账号主页链接。', 'Enter a full HTTPS link to your social profile.')
          : '';
      input.setCustomValidity(issue);
      if (issue && !invalidField) { invalidField = input; message = issue; }
      if (url) seen.add(url);
      return { platform: row.querySelector('[data-profile-platform]').dataset.platform, url };
    });
    profileError.textContent = message;
    return { profiles, invalidField };
  }
  function updateProfileButtons() {
    addProfile.hidden = rows.children.length >= maxCreatorProfiles;
    for (const button of rows.querySelectorAll('[data-remove-profile]')) button.hidden = rows.children.length === 1;
  }
  rows.addEventListener('input', validateProfiles);
  addProfile.addEventListener('click', () => {
    rows.insertAdjacentHTML('beforeend', profileRow());
    mountCreatorPlatformPicker(rows.lastElementChild.querySelector('.creators-platform-picker'));
    updateProfileButtons();
    rows.lastElementChild.querySelector('[data-profile-platform]').focus();
  });
  rows.addEventListener('click', event => {
    const remove = event.target.closest('[data-remove-profile]');
    if (!remove) return;
    const row = remove.closest('.creators-profile-row');
    const neighbor = row.nextElementSibling || row.previousElementSibling;
    row.remove();
    updateProfileButtons();
    validateProfiles();
    neighbor.querySelector('[data-profile-platform]').focus();
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const values = Object.fromEntries(new FormData(form));
    if (!country.dataset.code) {
      country.setCustomValidity(copy('请从列表中选择国家或地区。', 'Choose a country or region from the list.'));
      country.reportValidity();
      return;
    }
    const { profiles, invalidField } = validateProfiles();
    if (invalidField) { invalidField.reportValidity(); return; }
    const unselectedPlatform = rows.querySelector('[data-profile-platform]:not([data-platform])');
    if (unselectedPlatform) {
      profileError.textContent = copy('请为每个账号选择社媒平台。', 'Choose a platform for each profile.');
      unselectedPlatform.setAttribute('aria-invalid', 'true');
      unselectedPlatform.focus();
      return;
    }
    const application = { ...values, country: country.dataset.code, profiles, locale: document.documentElement.lang };
    const payload = JSON.stringify(application);
    if (payload !== previousPayload) {
      requestId = crypto.randomUUID();
      previousPayload = payload;
    }
    sending = true;
    form.setAttribute('aria-busy', 'true');
    for (const field of form.elements) field.disabled = true;
    submit.querySelector('span').textContent = copy('正在提交…', 'Submitting…');
    error.textContent = '';
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...application, requestId }), signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (response.status !== 201 || result.reference !== requestId) throw new Error('Creator submission failed');
      form.hidden = true;
      form.reset();
      const success = main.querySelector('.creators-form-success');
      success.hidden = false;
      success.querySelector('h3').focus();
    } catch {
      error.textContent = copy('暂时无法提交。请检查填写内容后重试，或联系 support@quickkol.com。', 'We couldn’t submit your profile. Check your details and try again, or email support@quickkol.com.');
    } finally {
      sending = false;
      form.removeAttribute('aria-busy');
      for (const field of form.elements) field.disabled = false;
      submit.querySelector('span').textContent = copy('提交', 'Submit');
    }
  });

  function closeMenus() {
    languageMenu.hidden = true;
    languageButton.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileButton.setAttribute('aria-expanded', 'false');
    mobileButton.querySelector('i').className = 'ph ph-list';
  }
  function updateTheme() {
    const theme = document.documentElement.dataset.theme;
    header.querySelectorAll('[data-theme-value]').forEach(button => {
      const active = button.dataset.themeValue === theme;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-active', active);
    });
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111315' : '#ffffff';
  }
  document.addEventListener('click', async event => {
    const theme = event.target.closest('[data-theme-value]')?.dataset.themeValue;
    if (theme) {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem('quickkol-theme', theme);
      updateTheme();
    }
    const option = event.target.closest('button[data-language-option]');
    if (option && !option.disabled) {
      await loadLocale(option.dataset.languageOption);
      setPageLocale(option.dataset.languageOption);
      closeMenus();
    } else if (event.target.closest('[data-language]')) {
      languageMenu.hidden = !languageMenu.hidden;
      languageButton.setAttribute('aria-expanded', String(!languageMenu.hidden));
    } else if (event.target.closest('[data-menu]')) {
      const open = mobileMenu.classList.toggle('is-open');
      mobileButton.setAttribute('aria-expanded', String(open));
      mobileButton.querySelector('i').className = `ph ${open ? 'ph-x' : 'ph-list'}`;
    } else if (!event.target.closest('[data-language-switcher], [data-mobile-nav]') || event.target.closest('[data-mobile-nav] a')) closeMenus();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenus(); });
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('[data-scroll-progress]').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  applyTranslations();
  updateTheme();
  onScroll();
}
