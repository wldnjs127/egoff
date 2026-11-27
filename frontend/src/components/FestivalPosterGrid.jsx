import { Link } from "react-router";
import FestivalPoster from './FestivalPoster.jsx';

export default function FestivalPosterGrid({ festivals }) {
  return (
    <ul className="festival-poster-grid" aria-label="영화제 포스터 목록">
      {festivals.map((festival) => {
        const content = (
          <figure>
            <div className="festival-poster-media">
              <FestivalPoster src={festival.poster} alt={festival.posterAlt || `${festival.editionLabel} 포스터`} loading="lazy" />
            </div>
            <figcaption>
              <h2>{festival.editionLabel}{festival.edition != null && ` (${festival.year ?? '—'})`}</h2>
            </figcaption>
          </figure>
        );

        return (
          <li key={festival.id} className="festival-poster-card">
            {festival.edition != null ? (
              <Link to={`/archive/${encodeURIComponent(festival.edition)}`} aria-label={`${festival.editionLabel} 기록 보기`}>{content}</Link>
            ) : content}
          </li>
        );
      })}
    </ul>
  );
}
