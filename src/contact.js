import './contact.css';
import { initI18n, setPageLocale, localizeCopy, applyTranslations, loadLocale } from './i18n.js';

const supportEmail = 'support@quickkol.com';
const topics = [
  ['product', '产品与套餐咨询', 'Product & plan questions'],
  ['support', '账户与使用支持', 'Account & product support'],
  ['billing', '订阅与积分账单', 'Subscriptions & credits'],
  ['other', '其他问题', 'Something else'],
];
const arrow = '<i class="ph ph-arrow-right" aria-hidden="true"></i>';

export function mountContact(initialLocale) {
  let locale = initialLocale;
  let submitting = false;
  let submissionStatus = null;
  let requestId = crypto.randomUUID();
  let previousPayload = '';
  const main = document.querySelector('#main');
  const copy = localizeCopy;
  main.classList.add('contact-page');
  document.querySelectorAll('header a[href^="#"], footer a[href^="#"]').forEach((link) => {
    link.setAttribute('href', `/${link.getAttribute('href')}`);
  });
  document.querySelector('.footer-back-to-top').setAttribute('href', '#main');
  document.querySelector('footer a[href="/contact/"]').setAttribute('aria-current', 'page');
  document.querySelector('.site-footer').classList.add('is-visible');
  document.querySelector('[data-start]').addEventListener('click', () => { window.location.href = 'https://app.quickkol.com/en/login'; });

  function updateSubmissionState() {
    main.querySelectorAll('form input, form textarea, form select').forEach((field) => { field.disabled = submitting; });
    const button = main.querySelector('.contact-submit');
    button.disabled = submitting || submissionStatus?.kind === 'success';
    button.innerHTML = `${submitting ? copy('正在提交…', 'Submitting…') : copy('提交消息', 'Send message')} ${arrow}`;
    const status = main.querySelector('[data-contact-status]');
    status.hidden = !submissionStatus;
    status.classList.toggle('is-error', submissionStatus?.kind === 'error');
    status.querySelector('p').textContent = submissionStatus?.kind === 'success'
      ? copy('消息已提交，QuickKOL 团队会通过邮箱回复你。', 'Your message has been submitted. The QuickKOL team will reply by email.')
      : copy('提交暂未完成，请稍后重试，或直接写信至 support@quickkol.com。', 'Your message could not be submitted. Please retry later or email support@quickkol.com.');
    status.querySelector('small').textContent = submissionStatus?.reference ? `${copy('提交编号', 'Reference')}: ${submissionStatus.reference}` : '';
  }

  function render() {
    const form = main.querySelector('form');
    const values = form ? Object.fromEntries(Array.from(form.elements).filter((field) => field.name).map((field) => [field.name, field.value])) : {};
    main.innerHTML = `
      <section class="contact-hero" aria-labelledby="contact-title">
        <p class="contact-kicker">CONTACT QUICKKOL</p>
        <h1 id="contact-title">${copy('和 QuickKOL 团队<span>聊聊</span>', 'Talk to the <span>QuickKOL team.</span>')}</h1>
        <p>${copy('无论你正在了解产品，还是在使用中遇到问题，都可以在这里找到我们。', 'Exploring QuickKOL or need help with your account? Tell us what’s on your mind.')}</p>
      </section>

      <section class="contact-layout" aria-label="${copy('咨询与支持', 'Questions and support')}">
        <aside class="contact-guide" aria-label="${copy('联系 QuickKOL', 'Contact QuickKOL')}">
          <div class="contact-illustration"><img src="/assets/contact-conversation.png" alt="${copy('蓝色信封与聊天气泡，联系 QuickKOL', 'Blue envelope and chat bubbles for contacting QuickKOL')}" width="1122" height="1402" /></div>
          <div class="contact-email"><p>${copy('也可以直接发邮件', 'PREFER EMAIL?')}</p><a href="mailto:${supportEmail}">${supportEmail} ${arrow}</a></div>
        </aside>

        <div class="contact-form-card">
          <p class="contact-kicker">START A CONVERSATION</p>
          <h2 id="contact-form-title">${copy('我们能帮你什么？', 'How can we help?')}</h2>
          <p class="contact-form-intro">${copy('简单说说你的需求或问题。', 'A little context will help us point you in the right direction.')}</p>
          <form aria-labelledby="contact-form-title">
            <div class="contact-fields">
              <label for="contact-name">${copy('你的称呼', 'Your name')} <span aria-hidden="true">*</span><input id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" placeholder="${copy('怎么称呼你？', 'What should we call you?')}" required /></label>
              <label for="contact-email">${copy('邮箱地址', 'Email address')} <span aria-hidden="true">*</span><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@company.com" required /></label>
              <label for="contact-company">${copy('公司或品牌', 'Company or brand')} <small>${copy('（可选）', '(optional)')}</small><input id="contact-company" name="company" type="text" autocomplete="organization" maxlength="120" placeholder="${copy('你的团队或品牌名称', 'Your team or brand name')}" /></label>
              <label for="contact-account-email">${copy('QuickKOL 注册邮箱', 'QuickKOL account email')} <small>${copy('（可选）', '(optional)')}</small><input id="contact-account-email" name="accountEmail" type="email" maxlength="254" placeholder="${copy('已注册？填写你的账户邮箱', 'Already registered? Your account email')}" /></label>
              <label class="contact-topic-field" for="contact-topic">${copy('问题类型', 'What is this about?')} <span aria-hidden="true">*</span><select id="contact-topic" name="topic" required><option value="" disabled selected>${copy('选择一个类型', 'Choose a topic')}</option>${topics.map(([value, zh, en]) => `<option value="${value}">${copy(zh, en)}</option>`).join('')}</select></label>
              <label class="contact-message-field" for="contact-message">${copy('你的消息', 'Your message')} <span aria-hidden="true">*</span><textarea id="contact-message" name="message" rows="5" maxlength="2000" placeholder="${copy('你希望 QuickKOL 帮你做什么？或者，使用中遇到了什么问题？', 'What would you like to do with QuickKOL, or what do you need help with?')}" aria-describedby="contact-account-note" required></textarea></label>
            </div>
            <p class="contact-field-note" id="contact-account-note">${copy('使用与账单问题，可在消息中注明操作步骤、发生时间或相关订单号。', 'For account or billing questions, include the steps, timing, or relevant order number in your message.')}</p>
            <label class="contact-trap" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
            <button class="button button-primary contact-submit" type="submit">${copy('提交消息', 'Send message')} ${arrow}</button>
            <p class="contact-privacy">${copy('了解我们如何处理你的信息：', 'Learn how we handle your information:')} <a href="/privacy.html">${copy('隐私政策', 'Privacy policy')}</a></p>
            <div class="contact-status" data-contact-status hidden>
              <p role="status"></p>
              <small></small>
            </div>
          </form>
        </div>
      </section>

      <section class="contact-shortcuts" aria-label="${copy('快速找到答案', 'Find an answer faster')}">
        <p>${copy('想先找找答案？', 'Looking for a quick answer?')}</p><div><a href="/pricing/#faq"><i class="ph ph-credit-card" aria-hidden="true"></i>${copy('套餐与计费', 'Plans & billing')} ${arrow}</a><a href="/faq/"><i class="ph ph-question" aria-hidden="true"></i>${copy('产品常见问题', 'Product FAQs')} ${arrow}</a></div>
      </section>
    `;
    Object.entries(values).forEach(([name, value]) => { const field = main.querySelector(`[name="${name}"]`); field.value = value; field.dataset.i18nUserEdited = "true"; });
    ['name', 'message'].forEach((name) => {
      const field = main.querySelector(`[name="${name}"]`);
      field.setCustomValidity(field.value && !field.value.trim() ? copy('请填写此项。', 'Please fill out this field.') : '');
    });
    document.title = copy('联系 QuickKOL — 产品咨询与客户支持', 'Contact QuickKOL — Product questions & customer support');
    document.querySelector('meta[name="description"]').content = copy('联系 QuickKOL 团队，咨询达人营销功能与套餐，获取账户、搜索、Campaign 工作流、订阅和积分账单的帮助。', 'Talk to QuickKOL about creator marketing features and plans, or get help with your account, search, campaign workflows, subscriptions, and credits.');
    updateSubmissionState();
  }

  main.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting || submissionStatus?.kind === 'success') return;
    const form = event.target;
    const values = Object.fromEntries(new FormData(form));
    const payload = JSON.stringify({ ...values, locale });
    if (payload !== previousPayload) { previousPayload = payload; requestId = crypto.randomUUID(); }
    submitting = true;
    submissionStatus = null;
    updateSubmissionState();
    try {
      const response = await fetch('/api/contact', { method: 'POST', signal: AbortSignal.timeout(30000), headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale, requestId }) });
      const result = await response.json();
      if (!response.ok || !result.ok || typeof result.reference !== 'string') throw new Error('Contact submission failed');
      submissionStatus = { kind: 'success', reference: result.reference };
    } catch { submissionStatus = { kind: 'error' }; }
    finally { submitting = false; updateSubmissionState(); }
  });
  main.addEventListener('input', (event) => {
    if (!submitting) { submissionStatus = null; updateSubmissionState(); }
    if (['name', 'message'].includes(event.target.name)) {
      event.target.setCustomValidity(event.target.value.trim() ? '' : copy('请填写此项。', 'Please fill out this field.'));
    }
  });

  function updateTheme() {
    const theme = document.documentElement.dataset.theme;
    document.querySelectorAll('[data-theme-value]').forEach((button) => {
      const active = button.dataset.themeValue === theme;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111315' : '#ffffff';
  }
  function closeMenus() {
    document.querySelector('[data-language-menu]').hidden = true;
    document.querySelector('[data-language]').setAttribute('aria-expanded', 'false');
    document.querySelector('[data-mobile-nav]').classList.remove('is-open');
    document.querySelector('[data-menu]').setAttribute('aria-expanded', 'false');
    document.querySelector('[data-menu] i').className = 'ph ph-list';
  }
  document.addEventListener('click', async (event) => {
    const themeButton = event.target.closest('[data-theme-value]');
    if (themeButton) {
      document.documentElement.dataset.theme = themeButton.dataset.themeValue;
      window.localStorage.setItem('quickkol-theme', themeButton.dataset.themeValue);
      updateTheme();
    }
    const languageButton = event.target.closest('[data-language]');
    if (languageButton) {
      const menu = document.querySelector('[data-language-menu]');
      menu.hidden = !menu.hidden;
      languageButton.setAttribute('aria-expanded', String(!menu.hidden));
    } else if (!event.target.closest('[data-language-switcher]') && !event.target.closest('[data-language-option]')) {
      document.querySelector('[data-language-menu]').hidden = true;
      document.querySelector('[data-language]').setAttribute('aria-expanded', 'false');
    }
    const option = event.target.closest('[data-language-option]');
    if (option && !option.disabled) {
      await loadLocale(option.dataset.languageOption);
      locale = option.dataset.languageOption;
      window.localStorage.setItem('quickkol-language', locale);
      setPageLocale(locale);
      render();
      applyTranslations();
      closeMenus();
    }
    if (event.target.closest('[data-menu]')) {
      const open = document.querySelector('[data-mobile-nav]').classList.toggle('is-open');
      document.querySelector('[data-menu]').setAttribute('aria-expanded', String(open));
      document.querySelector('[data-menu] i').className = `ph ${open ? 'ph-x' : 'ph-list'}`;
    }
    if (event.target.closest('[data-mobile-nav] a')) closeMenus();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenus(); });
  function updateScroll() {
    document.querySelector('[data-header]').classList.toggle('is-scrolled', window.scrollY > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('[data-scroll-progress]').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  initI18n(locale);
  render();
  applyTranslations();
  updateTheme();
  updateScroll();
}
