import { Link } from "react-router";
import PageTitle from "./PageTitle.jsx";
import FestivalPoster from './FestivalPoster.jsx';
import "./FestivalDetail.css";

// UI는 데이터 출처를 알 필요 없이 동일한 Festival 모델을 props로 받는다.
export default function FestivalDetail({ festival, showPageTitle = true, children }) {
  if (!festival) {
    return (
      <article className="festival-overview" role="status">
        {showPageTitle ? <PageTitle title="영화제" description="해당 회차의 자료를 준비하고 있습니다. 현재 표시할 상세 정보가 없습니다." /> : <><h2>해당 회차의 자료를 준비하고 있습니다.</h2><p>현재 표시할 상세 정보가 없습니다.</p></>}
        <Link to="/archive">역대 영화제 목록으로 돌아가기 →</Link>
      </article>
    );
  }

  const dates = [festival.startDate, festival.endDate].filter(Boolean);
  const period = [...new Set(dates)].map((date) => date.replaceAll("-", ".")).join(" ~ ") || "준비 중";

  return (
    <article className="festival-overview">
      {showPageTitle && <PageTitle title={festival.name} description={festival.slogan} />}
      <div className="festival-summary">
        <figure className="festival-poster">
          <FestivalPoster src={festival.posterUrl} alt={festival.posterAlt} />
          <Link className="festival-archive-link" to={`/archive/films?edition=${encodeURIComponent(festival.edition)}`}>
            역대 상영작 바로가기
          </Link>
          {children && (
            <a className="festival-archive-link" href="#festival-schedule-title" onClick={(event) => {
              const heading = document.getElementById("festival-schedule-title");
              if (!heading) return;
              event.preventDefault();
              heading.focus({ preventScroll: true });
              const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              heading.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
            }}>
              상영시간표 보기
            </a>
          )}
        </figure>

        <div className="festival-details">
          <dl className="festival-info">
            <div>
              <dt>명칭</dt>
              <dd className={festival.bookingUrl ? "festival-name-with-booking" : undefined}>
                <span>{festival.name}</span>
                {festival.bookingUrl && (
                  <a className="festival-archive-link festival-booking-link" href={festival.bookingUrl}>
                    예매하기
                  </a>
                )}
              </dd>
            </div>
            <div>
              <dt>기간</dt>
              <dd>{period}</dd>
            </div>
            <div>
              <dt>장소</dt>
              <dd>{festival.venue || '준비 중'}</dd>
            </div>
            <div>
              <dt>슬로건</dt>
              <dd>{festival.slogan || '준비 중'}</dd>
            </div>
          </dl>

          {festival.description?.trim() && <section className="festival-description">
            <h3>영화제 소개</h3>
            <p>{festival.description}</p>
          </section>}
        </div>
      </div>
      {children}
    </article>
  );
}
