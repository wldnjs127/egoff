import { Link, useParams } from "react-router";
import FestivalDetail from "../components/FestivalDetail.jsx";
import FestivalSchedule from "../components/FestivalSchedule.jsx";
import { CURRENT_FESTIVAL_EDITION, getFestivalByEdition } from "../data/festivals.js";
import useFestivalRequest from '../hooks/useFestivalRequest.js';

function DatabaseFestivalDetail({ edition }) {
  const { data, status, retry } = useFestivalRequest(`/${edition}`);
  if (status === 'loading') return <p role="status">영화제 기록을 불러오는 중입니다.</p>;
  if (status === 'error') return <div role="alert"><p>영화제 기록을 불러오지 못했습니다.</p><button type="button" onClick={retry}>다시 시도</button><p><Link to="/archive">역대 영화제 목록으로 돌아가기 →</Link></p></div>;
  return <FestivalDetail festival={data} />;
}

export default function FestivalDetailPage({ mode = "archive" }) {
  const { edition } = useParams();
  const isCurrent = mode === "current";
  const selectedEdition = isCurrent ? CURRENT_FESTIVAL_EDITION : edition;
  const festival = getFestivalByEdition(selectedEdition);
  if (!festival && /^[1-9]\d*$/.test(selectedEdition)) {
    return <DatabaseFestivalDetail key={selectedEdition} edition={selectedEdition} />;
  }
  return (
    <FestivalDetail festival={festival} showPageTitle={!isCurrent}>
      {festival?.edition === CURRENT_FESTIVAL_EDITION && <FestivalSchedule edition={festival.edition} />}
    </FestivalDetail>
  );
}
