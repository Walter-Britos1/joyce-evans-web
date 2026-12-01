export const normalizeByLang = (item, lang = 'en') => {
  if (!item) return null;

  const normalized = {};

  const neverTranslate = ['slug'];

  Object.keys(item).forEach((key) => {
    if (!neverTranslate.includes(key) && lang === 'es' && item[`${key}_es`] !== undefined) {
      normalized[key] = item[`${key}_es`];
    } else {
      normalized[key] = item[key];
    }
  });

  return normalized;
};
