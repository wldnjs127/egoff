const apiBase = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

export function getFilmSectionLabel(section) {
  return ({ 지구: '지구(초청작)', 유령: '유령(공모작)' })[section] ?? section
}

const textOrNull = (value) => typeof value === 'string' && value.trim() ? value : null

function toFilm(data) {
  if (!data || data.id == null || !Number.isInteger(data.editionNumber)) throw new Error('Invalid film response')
  return {
    id: String(data.id), edition: data.editionNumber, title: data.title,
    director: textOrNull(data.director), productionYear: data.productionYear === '' ? null : data.productionYear ?? null,
    thumbnailUrl: textOrNull(data.stillImageUrl), thumbnailAlt: data.title ? `${data.title} 스틸` : '',
    posterUrl: textOrNull(data.posterUrl), section: textOrNull(data.section)?.trim() ?? null,
    country: textOrNull(data.country), runtime: data.runtime === '' ? null : data.runtime ?? null, synopsis: textOrNull(data.synopsis),
    screenings: Array.isArray(data.screenings) ? data.screenings : [],
  }
}

export async function fetchFilms(path, signal) {
  const response = await fetch(`${apiBase}/api/films${path}`, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    const error = new Error('Film request failed')
    error.status = response.status
    throw error
  }
  const data = await response.json()
  if (!path.startsWith('/')) {
    if (!Array.isArray(data)) throw new Error('Invalid film list')
    return data.map(toFilm)
  }
  const film = toFilm(data)
  if (film.id !== path.slice(1)) throw new Error('Unexpected film id')
  return film
}
