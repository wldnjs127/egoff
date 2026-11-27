import { Link, useSearchParams } from 'react-router'
import FilmImage from './FilmImage.jsx'

const noFilms = []
const noEditions = []

// 작품 상세 경로가 실제 구현된 경우에만 resolveDetailHref를 전달한다.
export default function ArchiveFilmList({ films = noFilms, editions = noEditions, status = 'unconnected', onRetry, resolveDetailHref }) {
  const [params, setParams] = useSearchParams()
  const edition = params.get('edition') ?? ''
  const options = [...new Map([
    ...films.filter((film) => film.edition != null).map((film) => ({ value: String(film.edition), label: `제${film.edition}회 egoff` })),
    ...editions,
  ].map((entry) => [entry.value, entry])).values()]
  const selectionLabel = options.find((entry) => entry.value === edition)?.label ?? (edition ? `회차 ${edition.slice(0, 40)}` : '전체 회차')
  const filtered = films.filter((film) => !edition || String(film.edition) === edition)

  function selectEdition(value) {
    const next = new URLSearchParams(params)
    if (value) next.set('edition', value)
    else next.delete('edition')
    next.delete('section')
    setParams(next)
  }

  return (
    <>
      <div className="film-filter-panel">
        <div className="archive-filters" role="group" aria-label="상영 회차">
          <span className="film-filter-label">회차</span>
          <button type="button" aria-pressed={!edition} onClick={() => selectEdition('')}>전체</button>
          {options.map((entry) => <button key={entry.value} type="button" aria-pressed={edition === entry.value} onClick={() => selectEdition(entry.value)}>{entry.label}</button>)}
          {edition && !options.some((entry) => entry.value === edition) && <span className="film-unknown-edition">{selectionLabel} · 준비 중</span>}
        </div>
      </div>
      <p className="film-album-label">{selectionLabel} / 작은 사진첩</p>
      <div aria-busy={status === 'loading'}>
        {status === 'unconnected' && <div className="archive-empty" role="status"><h2>상영작 정보를 준비하고 있습니다.</h2><p>확인된 작품과 스틸 자료가 준비되면 이곳에서 볼 수 있습니다.</p></div>}
        {status === 'loading' && <p className="archive-empty" role="status">상영작 목록을 불러오는 중입니다.</p>}
        {status === 'error' && <div className="archive-empty" role="alert"><h2>상영작 목록을 불러오지 못했습니다.</h2>{onRetry && <button type="button" onClick={onRetry}>다시 시도</button>}</div>}
        {status === 'ready' && (
          <>
            <p className="film-result-count" role="status">{filtered.length}개의 항목</p>
            {filtered.length ? (
              <ul className="film-card-grid" aria-label="상영작 사진첩">
                {filtered.map((film) => {
                  const requestedHref = resolveDetailHref?.(film)
                  const href = typeof requestedHref === 'string' && requestedHref.startsWith('/') && !requestedHref.startsWith('//') ? requestedHref : null
                  const photo = (
                    <figure>
                      <FilmImage src={film.thumbnailUrl} alt={film.thumbnailAlt} className="film-thumbnail" />
                      <figcaption><h2>{film.title || '작품명 준비 중'}</h2>{film.director && <p>{film.director}</p>}</figcaption>
                    </figure>
                  )
                  return <li className="film-card" key={film.id}>{href ? <Link className="film-card-link" to={href}>{photo}</Link> : photo}</li>
                })}
              </ul>
            ) : <div className="archive-empty" role="status"><h2>표시할 상영작이 없습니다.</h2><p>상영작 자료를 준비하고 있습니다.</p>{edition && <button type="button" onClick={() => selectEdition('')}>전체 회차 보기</button>}</div>}
          </>
        )}
      </div>
    </>
  )
}
