import { Link } from "react-router";
import PageTitle from "../components/PageTitle.jsx";
import { CURRENT_FESTIVAL_EDITION, getFestivalByEdition } from "../data/festivals.js";

export default function CalendarPage() {
  const festival = getFestivalByEdition(CURRENT_FESTIVAL_EDITION);
  return (
    <article>
      <PageTitle title="달력" />
      <ul>
        <li>
          <time dateTime={festival.startDate}>{festival.startDate.replaceAll("-", ".")}</time>
          {" ~ "}
          <time dateTime={festival.endDate}>{festival.endDate.replaceAll("-", ".")}</time>
          {" · "}
          <Link to="/egoff">{festival.name}</Link>
        </li>
      </ul>
    </article>
  );
}
