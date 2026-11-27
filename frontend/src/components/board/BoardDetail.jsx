import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { boardHref, categoryLabel, formatBoardDate, selectBoardPosts } from '../../data/board.js'
import BoardComments from './BoardComments.jsx'
import PageTitle from '../PageTitle.jsx'

export default function BoardDetail({ posts, onDelete, onAddComment, onDeleteComment }) {
  const { postId } = useParams()
  const [params] = useSearchParams()
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  const post = posts.find((entry) => entry.id === postId)
  if (!post) return <div className="board-state"><h2>이 글을 찾을 수 없습니다.</h2><p>임시 글은 새로고침하면 사라집니다.</p><Link to={boardHref('', params)}>목록으로 돌아가기</Link></div>
  const ordered = selectBoardPosts(posts, params)
  const index = ordered.findIndex((entry) => entry.id === postId)
  const previous = index > 0 ? ordered[index - 1] : null
  const next = index >= 0 ? ordered[index + 1] : null

  function remove(event) {
    event.preventDefault()
    const result = onDelete(post, new FormData(event.currentTarget).get('password'))
    if (result) setError(result)
  }

  return (
    <>
      <article className="board-detail">
        <div><span className="board-category-label">{categoryLabel(post.category)}{post.isPinned ? ' · 상단 고정' : ''}</span><PageTitle title={post.title} as="h2" compact /><div className="board-post-meta"><span>{post.author}</span><time dateTime={post.createdAt}>{formatBoardDate(post.createdAt)}</time>{post.updatedAt && <span>임시 수정 {formatBoardDate(post.updatedAt)}</span>}</div></div>
        <p className="board-post-body">{post.content}</p>
        <div className="board-actions"><Link to={boardHref('', params)}>← 목록으로</Link><Link to={boardHref(`/${post.id}/edit`, params)}>수정</Link><button type="button" onClick={() => { setIsDeleting(!isDeleting); setError('') }}>{isDeleting ? '삭제 취소' : '삭제'}</button></div>
        {isDeleting && <form className="board-password-form" onSubmit={remove}><p>현재 탭에서만 제외합니다. 서버 삭제는 실행되지 않습니다.</p><label>글 비밀번호<input name="password" type="password" minLength={4} maxLength={64} autoComplete="current-password" required /></label><button type="submit">임시 목록에서 삭제</button>{error && <p className="board-error" role="alert">{error}</p>}</form>}
        <BoardComments post={post} onAdd={onAddComment} onDelete={onDeleteComment} />
      </article>
      <nav className="board-post-neighbors" aria-label="이전글과 다음글">
        {previous ? <Link to={boardHref(`/${previous.id}`, params)}><span>이전글</span>{previous.title}</Link> : <p>이전글이 없습니다.</p>}
        {next ? <Link to={boardHref(`/${next.id}`, params)}><span>다음글</span>{next.title}</Link> : <p>다음글이 없습니다.</p>}
      </nav>
    </>
  )
}
