import { NavLink, Outlet } from 'react-router'
import CategoryBar from '../components/CategoryBar.jsx'
import { CURRENT_FESTIVAL_EDITION, getFestivalEditionLabel } from '../data/festivals.js'
import './EgoffPage.css'

export default function EgoffPage() {
  return (
    <section className="egoff-page">
      <CategoryBar className="egoff-tabs" label="영화제 소개">
          <NavLink to="/egoff" end>
            {getFestivalEditionLabel(CURRENT_FESTIVAL_EDITION).toLowerCase()}
          </NavLink>
          <NavLink to="/egoff/identity">
            세계관
          </NavLink>
          <NavLink to="/egoff/team">
            만드는 사람들
          </NavLink>
          <NavLink to="/archive">역대 영화제</NavLink>
      </CategoryBar>

      <div className="egoff-body">
        <Outlet />
      </div>
    </section>
  )
}
