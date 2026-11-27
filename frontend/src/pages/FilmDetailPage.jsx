import { Link, useParams, useSearchParams } from 'react-router'
import useFilmRequest from '../hooks/useFilmRequest.js'
import FilmImage from '../components/FilmImage.jsx'
import { getFilmSectionLabel } from '../data/films.js'
import { formatScreeningDate, formatScreeningTime } from '../data/screenings.js'
import './FilmDetailPage.css'

export default function FilmDetailPage() {
  const { filmId } = useParams()
  const [params] = useSearchParams()
  const { data: film, status, retry } = useFilmRequest(`/${filmId}`)
  const listHref = `/archive/films${params.size ? `?${params}` : ''}`
  const back = <Link className="film-detail-back" to={listHref}>역대 상영작 목록으로 돌아가기 →</Link>
  if (status === 'loading') return <p className="film-detail-state" role="status">상영작 정보를 불러오는 중입니다.</p>
  if (status === 'error') return <div className="film-detail-state" role="alert"><p>상영작 정보를 불러오지 못했습니다.</p><button type="button" onClick={retry}>다시 시도</button><p>{back}</p></div>
  if (status === 'missing') return <div className="film-detail-state" role="status"><h2>해당 상영작을 찾을 수 없습니다.</h2>{back}</div>
  const info = [ `제${film.edition}회 egoff`, film.runtime == null ? null : `${film.runtime}분`,
    getFilmSectionLabel(film.section), film.country, film.productionYear ]
    .filter((value) => value != null && String(value).trim() !== '')
  return (
    <article className="film-detail">
      <figure className="film-detail-still"><FilmImage src={film.thumbnailUrl} alt={film.thumbnailAlt || film.title} detail /></figure>
      <div className="film-detail-content">
        <header className="film-detail-heading">
          <h1>{film.title}</h1>
          {film.director && <p className="film-detail-director">{film.director}</p>}
          <p className="film-detail-meta">{info.join(' · ')}</p>
        </header>
        {film.synopsis?.trim() && <section className="film-detail-synopsis"><h2>시놉시스</h2><p>{film.synopsis}</p></section>}
        {film.screenings.length > 0 && (
          <section className="film-detail-screenings" aria-labelledby="film-screenings-title">
            <h2 id="film-screenings-title">상영시간표</h2>
            <ul>
              {film.screenings.map((session) => (
                <li key={`${session.screeningDate}-${session.sessionNumber}`}>
                  <strong>{session.sessionNumber}회차</strong>
                  <time dateTime={session.screeningDate}>{formatScreeningDate(session.screeningDate, true)}</time>
                  <span>{formatScreeningTime(session)}</span>
                </li>
              ))}
            </ul>
            <p>※ 상영 시간은 개별 작품이 아닌 해당 회차의 전체 진행 시간입니다.</p>
          </section>
        )}
      </div>
      <footer className="film-detail-footer">{back}</footer>
    </article>
  )
}
