export function localizedFigureFiles(figure, locale) {
  const pick = value => Array.isArray(value) ? value[locale === 'zh-CN' || locale === 'zh' ? 0 : 1] : value;
  const file = pick(figure.file);
  const mobileFile = pick(figure.mobileFile);
  if (typeof file !== 'string' || !file) throw new Error('Figure needs a valid language-specific file');
  return { file, mobileFile };
}
