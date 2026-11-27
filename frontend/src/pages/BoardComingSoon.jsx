import './BoardComingSoon.css'

export default function BoardComingSoon() {
  return (
    <section className="board-coming-soon" aria-label="게시판">
      <div className="board-coming-soon-bubble">
        <p>
          유령들이 게시판을 만들고 있습니다..<br />
          조금만 기다려주세유~령!
        </p>
      </div>
      <div className="board-coming-soon-figure" aria-hidden="true">
        <div className="board-coming-soon-ghost">
          <img src="/images/ghost-lowpoly.png" alt="" width="1254" height="1254" />
        </div>
        <svg className="board-coming-soon-helmet" viewBox="0 0 112 66" focusable="false">
          <path fill="#e7ae28" d="M12 47 17 28 27 14 43 7 64 7 83 15 95 30 99 47 81 53 35 53Z" />
          <path fill="#f6c747" d="m12 47 5-19 10-14 16-7 21 0 19 8-8 18-4 16-36 4Z" />
          <path fill="#ffda68" d="M17 28 27 14 43 7 64 7 53 14 38 25 31 43 12 47Z" />
          <path fill="#f8cb50" d="m48 8 12-1 10 5-6 14-3 22-11 1 3-24Z" />
          <path fill="#d8a027" d="m60 7 10 5-6 14-3 22-4 1 3-23 7-14Z" />
          <path fill="#bd851b" d="m5 47 12-3 76 0 13 4-1 6-16 6-52 3L8 58l-4-5Z" />
          <path fill="#f6c443" d="m5 47 12-3 76 0 13 4-16 6-53 4L8 53Z" />
          <path fill="#ffda68" d="m8 48 9-3 20 4 52 0-16 3-36 3Z" />
        </svg>
      </div>
    </section>
  )
}
