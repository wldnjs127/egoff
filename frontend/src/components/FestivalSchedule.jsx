import { Link } from "react-router";
import useFestivalRequest from "../hooks/useFestivalRequest.js";
import { formatScreeningDate, formatScreeningTime } from "../data/screenings.js";

export default function FestivalSchedule({ edition }) {
  const { data, status, retry } = useFestivalRequest(`/${edition}/screenings`);
  const sessionsByDate = new Map();

  for (const session of data ?? []) {
    const date = session.screeningDate;
    if (!sessionsByDate.has(date)) sessionsByDate.set(date, []);
    sessionsByDate.get(date).push(session);
  }

  return (
    <section className="festival-schedule" aria-labelledby="festival-schedule-title">
      <h3 id="festival-schedule-title" tabIndex={-1}>상영시간표</h3>
      {status === "loading" && <p role="status">상영 일정을 불러오는 중입니다.</p>}
      {(status === "error" || status === "missing") && (
        <div role="alert">
          <p>상영 일정을 불러오지 못했습니다.</p>
          <button type="button" onClick={retry}>다시 시도</button>
        </div>
      )}
      {status === "ready" && (data.length === 0 ? (
        <p>등록된 상영 일정이 없습니다.</p>
      ) : (
        <div className="festival-schedule-days">
          {Array.from(sessionsByDate, ([date, sessions]) => (
            <section className="festival-schedule-day" key={date}>
              <h4><time dateTime={date}>{formatScreeningDate(date, true)}</time></h4>
              {sessions.map((session) => (
                <div className="festival-schedule-session" key={session.sessionNumber}>
                  <div className="festival-schedule-session-heading">
                    <h5>{session.sessionNumber}회차</h5>
                    <span>{formatScreeningTime(session)}</span>
                  </div>
                  <ol>
                    {session.films.map((film) => (
                      <li key={film.screeningOrder}>
                        <Link to={`/archive/films/${film.id}?edition=${edition}`}>{film.title}</Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          ))}
        </div>
      ))}
    </section>
  );
}
