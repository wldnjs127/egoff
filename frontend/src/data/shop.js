export const shopCategories = [
  { id: 'all', label: '전체', path: '/contents' },
  { id: 'monthly', label: '월간유령', path: '/contents/monthly-ghost' },
  { id: 'goods', label: '굿즈', path: '/contents/goods' },
]
export const shopStoreHomeUrl = null
const apiBase = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')
export const getShopCategoryLabel = (category) => shopCategories.find((entry) => entry.id === category)?.label ?? category
export function getContentExternalUrl(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null
  } catch { return null }
}
export async function fetchContents(path, signal) {
  const response = await fetch(`${apiBase}/api/contents${path}`, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) { const error = new Error('Content request failed'); error.status = response.status; throw error }
  const body = await response.json()
  const map = (item) => {
    if (!item || item.id == null || typeof item.category !== 'string') throw new Error('Invalid content response')
    return { id: String(item.id), category: item.category === 'monthly-ghost' ? 'monthly' : item.category,
      name: item.title, imageUrl: item.thumbnailUrl, imageAlt: item.title ?? '',
      description: typeof item.description === 'string' && item.description.trim() ? item.description : null,
      externalUrl: getContentExternalUrl(item.externalUrl) }
  }
  if (path.startsWith('/')) return map(body)
  if (!Array.isArray(body)) throw new Error('Invalid content list')
  return body.map(map).filter((item) => shopCategories.some((entry) => entry.id !== 'all' && entry.id === item.category))
}
export function getSmartStoreUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' &&
      !url.username && !url.password && !url.port &&
      ['smartstore.naver.com', 'brand.naver.com'].includes(url.hostname)
      ? url.href : null
  } catch {
    return null
  }
}
