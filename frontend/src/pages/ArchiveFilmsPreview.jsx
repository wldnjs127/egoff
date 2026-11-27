import { useState } from 'react'
import { Link } from 'react-router'
import ArchiveFilmList from '../components/ArchiveFilmList.jsx'

// 실제 영화/영화제 정보가 아닌 레이아웃 확인용 자료. production 빌드에는 포함하지 않는다.
const samples = Array.from({ length: 8 }, (_, index) => ({
  id: `film-layout-sample-${index + 1}`,
  title: index === 0 ? '긴 작품 제목의 줄바꿈을 확인하는 표시 영역' : '작품 제목 표시 영역',
  director: '감독 표시 영역',
  productionYear: '제작연도 표시 영역',
  edition: index % 2 === 0 ? 'sample-a' : 'sample-b',
  section: `부문 예시 ${index % 2 === 0 ? 'A' : 'B'}`,
  thumbnailUrl: null,
}))

export default function ArchiveFilmsPreview() {
  const [view, setView] = useState('ready')

  return (
    <>
      <aside className="film-preview-panel" aria-label="개발용 미리보기 설정">
        <strong>개발용 미리보기 · 실제 상영작 목록이 아닙니다.</strong>
        <p>스틸 이미지와 확정 자료가 없어 표시 영역만 배치했습니다. 회차 예시 A/B는 실제 회차가 아닌 필터 확인용 구분입니다.</p>
        <div className="film-preview-controls">
          <label htmlFor="film-preview-view">확인할 화면</label>
          <select id="film-preview-view" value={view} onChange={(event) => setView(event.target.value)}>
            <option value="ready">목록과 필터</option>
            <option value="loading">로딩</option>
            <option value="empty">빈 목록</option>
            <option value="error">오류</option>
          </select>
          <Link to="/archive/films">미리보기 닫기</Link>
        </div>
      </aside>
      <ArchiveFilmList
        key={view}
        films={view === 'empty' ? [] : samples}
        editions={[{ value: 'sample-a', label: '회차 예시 A' }, { value: 'sample-b', label: '회차 예시 B' }]}
        status={view === 'empty' ? 'ready' : view}
        onRetry={() => setView('ready')}
      />
    </>
  )
}
