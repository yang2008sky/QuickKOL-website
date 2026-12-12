import { localizeCopy as copy } from './i18n.js';
import { creatorPlatforms } from './creator-profile-fields.js';

const icons = {
  YouTube: 'youtube', Instagram: 'instagram', TikTok: 'tiktok', 'Twitter/X': 'x',
  Facebook: 'facebook', LinkedIn: 'linkedin', Twitch: 'twitch', Snapchat: 'snapchat',
  Pinterest: 'pinterest', Threads: 'threads', Reddit: 'reddit', Bluesky: 'bluesky',
  Kick: 'kick', Substack: 'substack',
};

export function renderCreatorPlatformIcon(platform) {
  const icon = icons[platform];
  return icon
    ? `<svg class="creators-platform-logo" aria-hidden="true"><use href="/assets/creator-picker-platforms.svg#${icon}"></use></svg>`
    : '<i class="ph ph-globe creators-platform-logo" aria-hidden="true"></i>';
}

export function renderCreatorPlatformPicker(id) {
  const other = copy('其他', 'Other');
  return `
    <div class="creators-platform-picker">
      <button class="creators-platform-toggle" data-profile-platform type="button" role="combobox"
        aria-label="${copy('社媒平台', 'Social platform')}" aria-required="true"
        aria-expanded="false" aria-controls="${id}">
        <span class="creators-platform-value" data-platform-value>${copy('选择平台', 'Platform')}</span>
        <i class="ph ph-caret-down" aria-hidden="true"></i>
      </button>
      <ul class="creators-picker-list" id="${id}" role="listbox" aria-label="${copy('社媒平台', 'Social platform')}" hidden>
        ${creatorPlatforms.map((platform, index) => `
          <li id="${id}-${index}" role="option" data-platform="${platform}" aria-selected="false">
            ${renderCreatorPlatformIcon(platform)}<span>${platform === 'Other' ? other : platform}</span>
            <i class="ph ph-check creators-picker-check" aria-hidden="true"></i>
          </li>
        `).join('')}
      </ul>
    </div>`;
}

export function mountCreatorPlatformPicker(picker) {
  const button = picker.querySelector('button');
  const value = picker.querySelector('[data-platform-value]');
  const list = picker.querySelector('[role="listbox"]');
  const options = [...list.children];
  let active = -1;

  function highlight(index) {
    if (active >= 0) options[active].classList.remove('is-active');
    active = index;
    const option = options[active];
    option.classList.add('is-active');
    button.setAttribute('aria-activedescendant', option.id);
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight;
    }
  }

  function open(index = 0) {
    list.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    const selected = options.findIndex(option => option.getAttribute('aria-selected') === 'true');
    highlight(selected < 0 ? index : selected);
  }

  function close() {
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-activedescendant');
  }

  function choose(option) {
    button.dataset.platform = option.dataset.platform;
    button.removeAttribute('aria-invalid');
    const label = option.querySelector('span').textContent;
    button.setAttribute('aria-label', `${copy('社媒平台', 'Social platform')}, ${label}`);
    value.replaceChildren(option.firstElementChild.cloneNode(true), option.querySelector('span').cloneNode(true));
    options.forEach(item => item.setAttribute('aria-selected', String(item === option)));
    close();
    button.dispatchEvent(new Event('input', { bubbles: true }));
  }

  button.addEventListener('click', () => list.hidden ? open() : close());
  button.addEventListener('blur', close);
  list.addEventListener('pointerdown', event => { if (event.target.closest('[role="option"]')) event.preventDefault(); });
  list.addEventListener('click', event => {
    const option = event.target.closest('[role="option"]');
    if (option) choose(option);
  });
  button.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      if (list.hidden) open(down ? 0 : options.length - 1);
      else highlight(down ? Math.min(active + 1, options.length - 1) : Math.max(active - 1, 0));
    } else if (!list.hidden && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      choose(options[active]);
    } else if (!list.hidden && event.key === 'Escape') {
      event.stopPropagation();
      close();
    }
  });
}
