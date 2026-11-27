import { useState } from 'react'
import { Link } from 'react-router'
import BoardController from '../components/board/BoardController.jsx'

// 실제 영화제 공지/사용자 글이 아닌 배치·검색·페이지네이션 검증 전용 자료.
const samples = Array.from({ length: 17 }, (_, index) => ({
  id: `board-sample-${String(index + 1).padStart(2, '0')}`,
  category: index < 2 ? 'notice' : index % 3 === 0 ? 'question' : 'free',
  isPinned: index < 2,
  title: index < 2 ? `[미리보기] 고정 공지 배치 예시 ${index + 1}` : `[미리보기] ${index === 2 ? '검색확인' : '목록과 긴 제목의 줄바꿈을 확인하는'} 게시글 예시 ${index + 1}`,
  content: '개발용 게시판 배치 예시입니다. 실제 영화제 공지나 이용자가 작성한 글이 아닙니다.\n\n본문, 글 수정·삭제, 댓글 입력 화면을 확인할 수 있습니다.',
  author: '익명(예시)',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: null,
  comments: index === 2 ? [{ id: 'board-sample-comment', author: '익명(예시)', content: '댓글 배치 확인용 예시입니다.', createdAt: '2026-01-01T00:00:00.000Z' }] : [],
}))

export default function BoardPreview() {
  const [view, setView] = useState('ready')
  return (
    <>
      <aside className="board-dev-panel"><strong>개발용 화면 확인</strong><p>샘플의 날짜·제목·작성자는 배치 확인용입니다. 샘플 수정·삭제 비밀번호: <code>preview</code>. 직접 만든 임시 글은 작성 시 입력한 비밀번호를 사용합니다.</p><div><label htmlFor="board-preview-state">확인할 상태</label><select id="board-preview-state" value={view} onChange={(event) => setView(event.target.value)}><option value="ready">목록</option><option value="empty">빈 목록</option><option value="loading">로딩</option><option value="error">오류</option></select><Link to="/board">미리보기 닫기</Link></div></aside>
      <BoardController key={view} initialPosts={view === 'empty' ? [] : samples} isPreview demoPassword="preview" status={view === 'empty' ? 'ready' : view} onRetry={() => setView('ready')} />
    </>
  )
}
