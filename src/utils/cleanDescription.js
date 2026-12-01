export function cleanDescription(html = '') {
  if (!html) return '';

  const withBreaks = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p)>/gi, '\n');

  const doc = new DOMParser().parseFromString(withBreaks, 'text/html');

  return (doc.body.textContent || '').replace(/\u00a0/g, ' ').trim();
}
