import { Link, useSearchParams } from 'react-router'
import { boardCategories, boardHref, categoryLabel, formatBoardDate, selectBoardPosts } from '../../data/board.js'

const PAGE_SIZE = 6

export default function BoardList({ posts, status, onRetry }) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  const filtered = selectBoardPosts(posts, params)
  const pinned = filtered.filter((post) => post.isPinned)
  const regular = filtered.filter((post) => !post.isPinned)
  const pageCount = Math.max(1, Math.ceil(regular.length / PAGE_SIZE))
  const requestedPage = Number(params.get('page')) || 1
  const page = Math.max(1, Math.min(pageCount, Math.floor(requestedPage)))
  const visible = [...pinned, ...regular.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)]
  const pageStart = Math.max(1, Math.min(page - 2, pageCount - 4))
  const pageNumbers = Array.from({ length: Math.min(5, pageCount) }, (_, index) => pageStart + index)

  function changeParams(changes) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) value ? next.set(key, value) : next.delete(key)
    setParams(next)
  }

  function pageHref(number) {
    const next = new URLSearchParams(params)
    next.set('page', String(number))
    return boardHref('', next)
  }

  function search(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    changeParams({ q: values.get('q').trim(), field: values.get('field'), page: '' })
  }

  return (
    <>
      <nav className="board-categories" aria-label="게시판 카테고리">
        {boardCategories.map((entry) => <button key={entry.id} type="button" aria-pressed={category === entry.id} onClick={() => changeParams({ category: entry.id === 'all' ? '' : entry.id, page: '' })}>{entry.label}</button>)}
      </nav>
      <div className="board-list-tools">
        <form className="board-search" key={`${params.get('q')}-${params.get('field')}`} onSubmit={search} role="search">
          <label className="board-sr-only" htmlFor="board-search-field">검색 범위</label>
          <select id="board-search-field" name="field" defaultValue={params.get('field') ?? 'all'}><option value="all">전체</option><option value="title">제목</option><option value="author">작성자</option></select>
          <label className="board-sr-only" htmlFor="board-search-query">검색어</label>
          <input id="board-search-query" name="q" type="search" maxLength={120} placeholder="이야기를 찾아보세요" defaultValue={params.get('q') ?? ''} />
          <button type="submit">검색</button>
        </form>
        <Link className="board-button" to={boardHref('/write', params)}>글쓰기 +</Link>
      </div>
      {params.get('q') && <p className="board-search-summary">‘{params.get('q')}’ 검색 결과 <button type="button" onClick={() => changeParams({ q: '', field: '', page: '' })}>검색 초기화</button></p>}
      <div className="board-list-heading"><p role="status">{filtered.length}개의 임시 게시글</p><span>고정 공지 먼저 · 최신순</span></div>
      <div aria-busy={status === 'loading'}>
        {status === 'loading' ? <p className="board-state" role="status">게시글 목록을 불러오는 중입니다.</p> : status === 'error' ? (
          <div className="board-state" role="alert"><h2>목록을 불러오지 못했습니다.</h2>{onRetry && <button type="button" onClick={onRetry}>미리보기로 돌아가기</button>}</div>
        ) : visible.length ? (
          <div className="board-list-paper">
            <div className="board-row board-column-labels" aria-hidden="true"><span>번호</span><span>제목</span><span>작성자</span><span>작성일</span></div>
            <ul className="board-post-list" aria-label="게시글 목록">
              {visible.map((post, index) => (
                <li key={post.id} className={`board-row${post.isPinned ? ' board-row-pinned' : ''}`}>
                  <span className="board-row-number">{post.isPinned ? '고정' : regular.length - ((page - 1) * PAGE_SIZE + index - pinned.length)}</span>
                  <Link className="board-row-title" to={boardHref(`/${post.id}`, params)}><span className="board-category-label">{categoryLabel(post.category)}</span>{post.title}{post.comments.length > 0 && <span className="board-comment-count"> [{post.comments.length}]</span>}</Link>
                  <span className="board-row-author">{post.author}</span>
                  <time className="board-row-date" dateTime={post.createdAt}>{formatBoardDate(post.createdAt)}</time>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="board-state" role="status"><h2>{params.get('q') ? '검색 결과가 없습니다.' : '아직 남겨진 이야기가 없습니다.'}</h2><p>{posts.length ? '다른 카테고리나 검색어로 찾아보세요.' : '실제 게시글 데이터가 연결되지 않았습니다. 글쓰기로 임시 화면을 확인할 수 있습니다.'}</p></div>
        )}
      </div>
      <nav className="board-pagination" aria-label="게시글 페이지">
        {page > 1 ? <Link to={pageHref(page - 1)} aria-label="이전 페이지">←</Link> : <span aria-disabled="true">←</span>}
        {pageNumbers.map((number) => <Link key={number} to={pageHref(number)} aria-current={number === page ? 'page' : undefined}>{number}</Link>)}
        {page < pageCount ? <Link to={pageHref(page + 1)} aria-label="다음 페이지">→</Link> : <span aria-disabled="true">→</span>}
      </nav>
    </>
  )
}
