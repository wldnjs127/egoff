import FestivalPosterGrid from '../components/FestivalPosterGrid.jsx'
import { getFestivalArchiveEntries } from '../data/festivals.js'
import useFestivalRequest from '../hooks/useFestivalRequest.js'
import './ArchiveFestivalsPage.css'

export default function ArchiveFestivalsPage() {
  const { data, status, retry } = useFestivalRequest('')
  const festivals = getFestivalArchiveEntries(data ?? []).map(({ edition, label, year, record }) => ({
    id: String(edition),
    edition,
    editionLabel: label,
    year,
    poster: record?.posterUrl ?? null,
    posterAlt: record?.posterAlt ?? '',
    slogan: record?.slogan ?? null,
  }))

  return (
    <section className="archive-festivals-page archive-list-content" aria-label="역대 영화제">
      <div className="festival-collection-caption"><span>작은 기록 보관함</span><span>{festivals.length}개 회차</span></div>
      {status === 'loading' && <p role="status">역대 영화제 기록을 불러오는 중입니다.</p>}
      {(status === 'error' || status === 'missing') && <div role="alert"><p>역대 영화제 기록을 불러오지 못했습니다.</p><button type="button" onClick={retry}>다시 시도</button></div>}
      {status === 'ready' && data.length === 0 && <p role="status">등록된 과거 영화제 기록이 없습니다.</p>}
      <FestivalPosterGrid festivals={festivals} />
    </section>
  )
}
