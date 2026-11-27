import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router'
import { boardHref, makeBoardId } from '../../data/board.js'
import BoardList from './BoardList.jsx'
import BoardDetail from './BoardDetail.jsx'
import BoardEditor from './BoardEditor.jsx'
import PageTitle from '../PageTitle.jsx'

export default function BoardController({ initialPosts, isPreview = false, demoPassword = '', status = 'ready', onRetry }) {
  const [posts, setPosts] = useState(initialPosts)
  const [message, setMessage] = useState('')
  // 현재 탭의 임시 확인에만 사용. 브라우저 저장소/게시글 데이터/로그/URL로 저장하지 않는다.
  // 실제 작성자 인증·비밀번호 검증은 향후 서버에서 처리해야 한다.
  const passwords = useRef(new Map())
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)
  const routeContent = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    routeContent.current?.focus({ preventScroll: true })
    routeContent.current?.scrollIntoView({ block: 'start' })
  }, [pathname])

  function verify(key, password, demoRecord) {
    if (passwords.current.has(key)) return passwords.current.get(key) === password
    return isPreview && demoRecord && demoPassword === password
  }

  function savePost(values, password, original) {
    if (original && !verify(`post:${original.id}`, password, initialPosts.some((post) => post.id === original.id))) return '비밀번호가 일치하지 않습니다. 임시 작성 시 입력한 값을 확인해주세요.'
    const id = original?.id ?? makeBoardId()
    const now = new Date().toISOString()
    const post = { ...original, ...values, id, createdAt: original?.createdAt ?? now, updatedAt: original ? now : null, comments: original?.comments ?? [] }
    if (!original) passwords.current.set(`post:${id}`, password)
    setPosts((current) => original ? current.map((entry) => entry.id === id ? post : entry) : [post, ...current])
    setMessage('이 화면의 임시 목록에 반영했습니다. 서버에는 저장되지 않았습니다.')
    navigate(boardHref(`/${id}`, params))
    return null
  }

  function deletePost(post, password) {
    if (!verify(`post:${post.id}`, password, initialPosts.some((entry) => entry.id === post.id))) return '비밀번호가 일치하지 않습니다.'
    setPosts((current) => current.filter((entry) => entry.id !== post.id))
    passwords.current.delete(`post:${post.id}`)
    post.comments.forEach((comment) => passwords.current.delete(`comment:${comment.id}`))
    setMessage('현재 탭의 임시 목록에서 제외했습니다. 서버 삭제는 실행되지 않았습니다.')
    navigate(boardHref('', params))
    return null
  }

  function addComment(postId, values, password) {
    const id = makeBoardId()
    const comment = { ...values, id, createdAt: new Date().toISOString() }
    passwords.current.set(`comment:${id}`, password)
    setPosts((current) => current.map((post) => post.id === postId ? { ...post, comments: [...post.comments, comment] } : post))
    setMessage('댓글을 현재 탭에만 임시 반영했습니다. 서버에는 저장되지 않았습니다.')
  }

  function deleteComment(post, commentId, password) {
    const demoRecord = initialPosts.some((entry) => entry.id === post.id && entry.comments.some((comment) => comment.id === commentId))
    if (!verify(`comment:${commentId}`, password, demoRecord)) return '비밀번호가 일치하지 않습니다.'
    setPosts((current) => current.map((entry) => entry.id === post.id ? { ...entry, comments: entry.comments.filter((comment) => comment.id !== commentId) } : entry))
    passwords.current.delete(`comment:${commentId}`)
    setMessage('댓글을 현재 탭에서만 제외했습니다. 서버 삭제는 실행되지 않았습니다.')
    return null
  }

  return (
    <>
      <PageTitle title={<Link to={boardHref('', params)}>게시판</Link>} description="떠돌다 만난 이야기, 여기에 남겨 주세요." />
      <aside className="board-local-notice">
        {isPreview && <strong>개발용 샘플 게시판입니다. 실제 게시글이 아닙니다. </strong>}
        서버 미연결 상태입니다. 작성·수정·삭제·댓글은 현재 탭에서만 임시 반영되며 새로고침하면 사라집니다. 비밀번호도 임시 확인용입니다.
      </aside>
      {message && <p className="board-message" role="status">{message}</p>}
      <div className="board-route-content" ref={routeContent} tabIndex={-1}>
      <Routes>
        <Route index element={<BoardList posts={posts} status={status} onRetry={onRetry} />} />
        <Route path="write" element={<BoardEditor key="write" onSave={savePost} />} />
        <Route path=":postId/edit" element={<BoardEditor key={pathname} posts={posts} onSave={savePost} />} />
        <Route path=":postId" element={<BoardDetail key={pathname} posts={posts} onDelete={deletePost} onAddComment={addComment} onDeleteComment={deleteComment} />} />
        <Route path="*" element={<div className="board-state"><h2>페이지를 찾을 수 없습니다.</h2><Link to={boardHref('', params)}>목록으로 돌아가기</Link></div>} />
      </Routes>
      </div>
    </>
  )
}
