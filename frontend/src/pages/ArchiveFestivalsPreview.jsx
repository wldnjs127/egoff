import { useState } from "react";
import { Link } from "react-router";
import FestivalPosterGrid from "../components/FestivalPosterGrid.jsx";

// 배치 확인 전용. 실제 영화제 목록/API 응답으로 사용하지 않는다.
const layoutSamples = Array.from({ length: 8 }, (_, index) => ({
  id: `layout-sample-${index + 1}`,
  poster: "/images/6th-poster.jpg",
  posterAlt: "배치 확인용으로 반복 사용한 기존 제6회 포스터",
  slogan: "슬로건 표시 영역",
  editionLabel: `배치 확인용 카드 ${index + 1} · 회차 표시 영역`,
}));

export default function ArchiveFestivalsPreview() {
  const [view, setView] = useState("list");

  return (
    <>
      <aside className="festival-preview-panel" aria-label="개발용 미리보기 설정">
        <strong>개발용 미리보기 · 실제 영화제 목록이 아닙니다.</strong>
        <p>기존 제6회 포스터 한 장을 반복 사용합니다. 문구는 정보 배치용이며, 카드 번호는 영화제 회차가 아닙니다.</p>
        <div className="festival-preview-controls">
          <label htmlFor="festival-preview-state">확인할 화면</label>
          <select id="festival-preview-state" value={view} onChange={(event) => setView(event.target.value)}>
            <option value="list">포스터 목록</option>
            <option value="loading">로딩</option>
            <option value="empty">빈 목록</option>
            <option value="error">오류</option>
          </select>
          <Link to="/archive">미리보기 닫기</Link>
        </div>
      </aside>

      <div aria-busy={view === "loading"}>
        {view === "list" && <FestivalPosterGrid festivals={layoutSamples} />}
        {view === "loading" && (
          <p className="festival-list-state" role="status">영화제 목록을 불러오는 중입니다. (개발용 상태 예시)</p>
        )}
        {view === "empty" && (
          <div className="festival-list-state" role="status">
            <h2>표시할 영화제가 없습니다.</h2>
            <p>개발용 빈 목록 예시입니다. 실제 조회 결과가 아닙니다.</p>
          </div>
        )}
        {view === "error" && (
          <div className="festival-list-state" role="alert">
            <h2>목록을 불러오지 못했습니다.</h2>
            <p>개발용 오류 예시입니다. 서버 요청은 보내지 않습니다.</p>
            <button type="button" onClick={() => setView("list")}>목록 미리보기로 돌아가기</button>
          </div>
        )}
      </div>
    </>
  );
}
