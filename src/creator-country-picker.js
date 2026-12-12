import { creatorCountryCodes } from './creator-profile-fields.js';
import { localizeCopy as copy } from './i18n.js';

export function mountCreatorCountryPicker(picker, locale) {
  const input = picker.querySelector('input');
  const flag = picker.querySelector('[data-country-flag]');
  const list = picker.querySelector('[role="listbox"]');
  const empty = picker.querySelector('[role="status"]');
  const names = new Intl.DisplayNames(locale, { type: 'region' });
  const english = new Intl.DisplayNames('en', { type: 'region' });
  const fold = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  const aliases = { US: 'USA', GB: 'UK', AE: 'UAE' };
  const countries = creatorCountryCodes.map((code, index) => ({
    code,
    flagPosition: `${-(index % 16) * 24}px ${-Math.floor(index / 16) * 18}px`,
    name: names.of(code),
    keywords: fold([names.of(code), english.of(code), aliases[code]].join(' ')),
  })).sort((first, second) => first.name.localeCompare(second.name, locale));
  let matches = [];
  let active = -1;

  function open(query) {
    const term = fold(query);
    matches = countries.filter(({ code, keywords }) => keywords.includes(term) || code.toLowerCase() === term);
    list.replaceChildren(...matches.map(({ code, name, flagPosition }) => {
      const option = document.createElement('li');
      option.id = 'creator-country-' + code;
      option.dataset.code = code;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', String(code === input.dataset.code));
      const icon = document.createElement('span');
      icon.className = 'creators-country-flag';
      icon.style.backgroundPosition = flagPosition;
      icon.setAttribute('aria-hidden', 'true');
      option.append(icon, name);
      return option;
    }));
    active = -1;
    input.removeAttribute('aria-activedescendant');
    input.setAttribute('aria-expanded', 'true');
    list.hidden = false;
    empty.hidden = matches.length > 0;
  }

  function close() {
    list.hidden = empty.hidden = true;
    input.removeAttribute('aria-activedescendant');
    input.setAttribute('aria-expanded', 'false');
  }

  function choose(code) {
    const country = countries.find(item => item.code === code);
    input.value = country.name;
    input.dataset.code = code;
    flag.style.backgroundPosition = country.flagPosition;
    flag.hidden = false;
    input.setCustomValidity('');
    close();
  }

  function openForSearch() {
    if (input.dataset.code) input.select();
    open(input.dataset.code ? '' : input.value);
  }

  input.addEventListener('focus', openForSearch);
  input.addEventListener('click', () => {
    if (list.hidden) openForSearch();
  });
  input.addEventListener('blur', close);
  input.addEventListener('input', () => {
    delete input.dataset.code;
    flag.hidden = true;
    input.setCustomValidity(copy('请从列表中选择国家或地区。', 'Choose a country or region from the list.'));
    open(input.value);
  });
  list.addEventListener('pointerdown', event => {
    if (event.target.closest('[role="option"]')) event.preventDefault();
  });
  list.addEventListener('click', event => {
    const option = event.target.closest('[role="option"]');
    if (option) choose(option.dataset.code);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !list.hidden) {
      event.stopPropagation();
      close();
    } else if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (list.hidden) open(input.dataset.code ? '' : input.value);
      if (!matches.length) return;
      if (active >= 0) list.children[active].classList.remove('is-active');
      if (event.key === 'ArrowDown') active = Math.min(active + 1, matches.length - 1);
      else active = active < 0 ? matches.length - 1 : Math.max(active - 1, 0);
      const option = list.children[active];
      option.classList.add('is-active');
      input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && !list.hidden) {
      event.preventDefault();
      const match = matches[active] || (matches.length === 1 ? matches[0] : null);
      if (match) choose(match.code);
    }
  });
}
