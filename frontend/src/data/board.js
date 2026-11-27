/**
 * 게시글: {id, category, title, content, author, createdAt, updatedAt,
 * isPinned, comments:[{id, author, content, createdAt}]}
 * 날짜는 ISO 문자열. 비밀번호는 게시글/댓글 데이터에 포함하지 않는다.
 * 향후 API 응답을 이 모델로 변환하고 BoardController의 임시 작업을 교체한다.
 */
export const boardCategories = [
  { id: 'all', label: '전체' },
  { id: 'notice', label: '공지' },
  { id: 'free', label: '자유게시판' },
  { id: 'question', label: '문의' },
]

export function getBoardPosts() {
  return [] // 실제 게시글 자료 없음. API 호출이나 저장을 하지 않는다.
}

export function categoryLabel(category) {
  return boardCategories.find((entry) => entry.id === category)?.label ?? '게시판'
}

export function formatBoardDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '작성일 미정' : new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

export function selectBoardPosts(posts, params) {
  const category = params.get('category') ?? 'all'
  const query = (params.get('q') ?? '').trim().toLocaleLowerCase()
  const field = params.get('field') ?? 'all'
  return posts.filter((post) => {
    const text = field === 'title' ? post.title : field === 'author' ? post.author : `${post.title} ${post.content} ${post.author}`
    return (category === 'all' || post.category === category) && (!query || text.toLocaleLowerCase().includes(query))
  }).sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id))
}

export function boardHref(path, params) {
  const query = params.toString()
  return `/board${path}${query ? `?${query}` : ''}`
}

export function makeBoardId() {
  return globalThis.crypto?.randomUUID?.() ?? `draft-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}
