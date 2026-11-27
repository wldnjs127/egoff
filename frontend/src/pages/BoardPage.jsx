import { lazy, Suspense } from 'react'
import { Link, useSearchParams } from 'react-router'
import BoardController from '../components/board/BoardController.jsx'
import { getBoardPosts } from '../data/board.js'
import './BoardPage.css'

const BoardPreview = import.meta.env.DEV ? lazy(() => import('./BoardPreview.jsx')) : null

export default function BoardPage() {
  const [params] = useSearchParams()
  const isPreview = import.meta.env.DEV && params.get('preview') === 'layout'
  return (
    <div className="board-page">
      {isPreview && BoardPreview ? (
        <Suspense fallback={<p className="board-state" role="status">미리보기를 불러오는 중입니다.</p>}><BoardPreview /></Suspense>
      ) : (
        <>
          <BoardController initialPosts={getBoardPosts()} />
          {import.meta.env.DEV && <aside className="board-dev-panel"><Link to="/board?preview=layout">개발용 게시판 미리보기 →</Link></aside>}
        </>
      )}
    </div>
  )
}
