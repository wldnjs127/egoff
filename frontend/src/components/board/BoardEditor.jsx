import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { boardCategories, boardHref } from '../../data/board.js'
import PageTitle from '../PageTitle.jsx'

export default function BoardEditor({ posts, onSave }) {
  const { postId } = useParams()
  const [params] = useSearchParams()
  const original = postId ? posts?.find((post) => post.id === postId) : null
  if (postId && !original) return <div className="board-state"><h2>수정할 글을 찾을 수 없습니다.</h2><Link to={boardHref('', params)}>목록으로 돌아가기</Link></div>
  return <PostForm original={original} onSave={onSave} params={params} />
}

function PostForm({ original, onSave, params }) {
  const [values, setValues] = useState(() => ({ category: original?.category ?? (['free', 'question', 'notice'].includes(params.get('category')) ? params.get('category') : 'free'), author: original?.author ?? '', title: original?.title ?? '', content: original?.content ?? '', isPinned: original?.isPinned ?? false }))
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  function field(event) {
    const { name, value, checked, type } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function submit(event) {
    event.preventDefault()
    if (!values.title.trim() || !values.content.trim()) { setError('제목과 내용을 입력해주세요.'); return }
    const result = onSave({ ...values, author: values.author.trim() || '익명', title: values.title.trim(), content: values.content.trim(), isPinned: values.category === 'notice' && values.isPinned }, password, original)
    if (result) setError(result)
  }

  return (
    <section className="board-editor" aria-labelledby="board-editor-title">
      <PageTitle id="board-editor-title" title={original ? '글 수정' : '글쓰기'} as="h2" compact />
      <p className="board-form-note">내용은 현재 탭에만 남습니다. 공지 작성·고정도 임시 화면 확인용이며, 실제 운영 권한은 연결되지 않았습니다.</p>
      <form onSubmit={submit}>
        <div className="board-form-pair">
          <label>카테고리<select name="category" value={values.category} onChange={field}>{boardCategories.filter((entry) => entry.id !== 'all').map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}</select></label>
          <label>작성자 (비우면 익명)<input name="author" value={values.author} onChange={field} maxLength={20} autoComplete="off" /></label>
        </div>
        {values.category === 'notice' && <label className="board-checkbox"><input type="checkbox" name="isPinned" checked={values.isPinned} onChange={field} />목록 상단에 고정 (임시)</label>}
        <label>제목<input name="title" value={values.title} onChange={field} maxLength={120} required /></label>
        <label>내용<textarea name="content" value={values.content} onChange={field} maxLength={10000} rows={12} required /></label>
        <label>비밀번호 {original ? '(임시 작성 시 입력한 값)' : '(임시 수정·삭제 확인용)'}<input name="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={4} maxLength={64} autoComplete={original ? 'current-password' : 'new-password'} required /></label>
        <p className="board-form-note">4자 이상 입력해주세요. 실제 계정 인증이나 서버 비밀번호 보호 기능은 아닙니다.</p>
        {error && <p className="board-error" role="alert">{error}</p>}
        <div className="board-actions"><button type="button" onClick={() => setShowPreview(!showPreview)}>{showPreview ? '본문 미리보기 닫기' : '본문 미리보기'}</button><Link to={boardHref(original ? `/${original.id}` : '', params)}>취소</Link><button className="board-button-primary" type="submit">임시 {original ? '수정' : '목록'}에 반영</button></div>
      </form>
      {showPreview && <article className="board-body-preview"><h3>{values.title || '제목 미리보기'}</h3><p>{values.content || '작성한 내용이 여기에 표시됩니다.'}</p></article>}
    </section>
  )
}
