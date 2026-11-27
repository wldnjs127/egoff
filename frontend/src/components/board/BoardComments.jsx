import { useState } from 'react'
import { formatBoardDate } from '../../data/board.js'

export default function BoardComments({ post, onAdd, onDelete }) {
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    if (!values.get('content').trim()) { setError('댓글 내용을 입력해주세요.'); return }
    onAdd(post.id, { author: values.get('author').trim() || '익명', content: values.get('content').trim() }, values.get('password'))
    form.reset()
    setError('')
  }

  return (
    <section className="board-comments" aria-labelledby="board-comments-title">
      <h3 id="board-comments-title">댓글 <span>{post.comments.length}</span></h3>
      <ul className="board-comment-list">{post.comments.map((comment) => <Comment key={comment.id} comment={comment} onDelete={(password) => onDelete(post, comment.id, password)} />)}</ul>
      {post.comments.length === 0 && <p className="board-form-note">아직 댓글이 없습니다.</p>}
      <form className="board-comment-form" onSubmit={submit}>
        <div className="board-form-pair"><label>작성자 (비우면 익명)<input name="author" maxLength={20} autoComplete="off" /></label><label>댓글 비밀번호<input name="password" type="password" minLength={4} maxLength={64} autoComplete="new-password" required /></label></div>
        <label>댓글<textarea name="content" rows={3} maxLength={2000} required /></label>
        {error && <p className="board-error" role="alert">{error}</p>}
        <div className="board-actions"><span className="board-form-note">서버에 저장되지 않습니다.</span><button type="submit">댓글 임시 반영</button></div>
      </form>
    </section>
  )
}

function Comment({ comment, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  function remove(event) {
    event.preventDefault()
    const result = onDelete(new FormData(event.currentTarget).get('password'))
    if (result) setError(result)
  }
  return <li><div className="board-comment-meta"><strong>{comment.author}</strong><time dateTime={comment.createdAt}>{formatBoardDate(comment.createdAt)}</time><button type="button" onClick={() => { setIsDeleting(!isDeleting); setError('') }}>{isDeleting ? '취소' : '댓글 삭제'}</button></div><p className="board-comment-body">{comment.content}</p>{isDeleting && <form className="board-password-form" onSubmit={remove}><label>댓글 비밀번호<input name="password" type="password" minLength={4} maxLength={64} autoComplete="current-password" required /></label><button type="submit">댓글 임시 삭제</button>{error && <p className="board-error" role="alert">{error}</p>}</form>}</li>
}
