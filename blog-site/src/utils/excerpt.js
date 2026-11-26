export function makeExcerpt(body, words = 7) {
  const text = ((Array.isArray(body) ? body[0] : body) ?? '').trim()
  const list = text.split(/\s+/)

  if (list.length <= words) return text
  return list.slice(0, words).join(' ').replace(/[,.;:]$/, '') + '…'
}