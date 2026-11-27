
import { useSearchParams } from 'react-router'
import ArchiveFilmList from '../components/ArchiveFilmList.jsx'
import { getFestivalEditionLabel } from '../data/festivals.js'
import useFilmRequest from '../hooks/useFilmRequest.js'
import './ArchiveFilmsPage.css'


function ConnectedFilmList() {
  const [params] = useSearchParams()
  const edition = params.get('edition') ?? ''
  const { data, status, retry } = useFilmRequest(edition ? `?editionNumber=${encodeURIComponent(edition)}` : '')
  const editions = Array.from({ length: 6 }, (_, index) => ({ value: String(6 - index), label: getFestivalEditionLabel(6 - index) }))
  return <ArchiveFilmList films={data ?? []} editions={editions} status={status === 'missing' ? 'error' : status} onRetry={retry}
    resolveDetailHref={(film) => `/archive/films/${encodeURIComponent(film.id)}${params.size ? `?${params}` : ''}`} />
}

export default function ArchiveFilmsPage() {
  return <section className="archive-films-page archive-list-content" aria-label="역대 상영작"><ConnectedFilmList /></section>
}