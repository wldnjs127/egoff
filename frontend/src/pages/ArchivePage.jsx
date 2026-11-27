import { Link, NavLink, Outlet, useLocation, useMatch } from 'react-router'
import CategoryBar from '../components/CategoryBar.jsx'
import './ArchivePage.css'

export default function ArchivePage() {
  const { search } = useLocation()
  const filmsMatch = useMatch('/archive/films/*')
  const recordMatch = useMatch('/archive/:edition')
  const isRecord = Boolean(recordMatch && recordMatch.params.edition !== 'films')
  const filmsHref = isRecord
    ? `/archive/films?edition=${encodeURIComponent(recordMatch.params.edition)}`
    : `/archive/films${filmsMatch ? search : ''}`

  return (
    <section className="archive-page">
      <CategoryBar className="archive-menu" label="아카이브 콘텐츠">
        <Link to="/archive" className={!filmsMatch ? 'active' : undefined} aria-current={!filmsMatch ? 'page' : undefined}>역대 영화제</Link>
        <NavLink to={filmsHref}>역대 상영작</NavLink>
      </CategoryBar>
      <Outlet />
    </section>
  )
}
