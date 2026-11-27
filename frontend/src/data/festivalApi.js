// VITE_API_BASE_URL: 운영 API의 origin 또는 경로 접두사. 미설정 시 같은 origin의 /api 사용.
const apiBase = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

function festivalDisplayText(value) {
  return value?.replace(/\begoff\b/gi, 'egoff') ?? null
}

function toFestival(response) {
  if (!response || !Number.isInteger(response.editionNumber)) throw new Error('Invalid festival response')
  return {
    edition: response.editionNumber,
    year: response.year,
    name: festivalDisplayText(response.title),
    slogan: festivalDisplayText(response.slogan),
    description: festivalDisplayText(response.description),
    posterUrl: response.posterUrl ?? null,
    posterAlt: `${response.editionNumber}회 egoff 포스터`,
    startDate: response.startDate ?? null,
    endDate: response.endDate ?? null,
    venue: response.venue ?? null,
  }
}

export async function fetchFestivals(path, signal) {
  const response = await fetch(`${apiBase}/api/festivals${path}`, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    const error = new Error('Festival request failed')
    error.status = response.status
    throw error
  }
  const data = await response.json()
  if (path.endsWith('/screenings')) {
    if (!Array.isArray(data)) throw new Error('Invalid screening schedule')
    return data
  }
  if (path === '') {
    if (!Array.isArray(data)) throw new Error('Invalid festival list')
    return data.map(toFestival).filter((festival) => festival.edition > 0)
  }
  const festival = toFestival(data)
  if (String(festival.edition) !== path.slice(1)) throw new Error('Unexpected festival edition')
  return festival
}
