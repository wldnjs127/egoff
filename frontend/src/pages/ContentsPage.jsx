import { memo, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import './ContentsPage.css'

const title = '유령의 수집일기'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const assets = '/images/contents-preview'
const handwriting = `${assets}/handwriting`
const mobileReaderQuery = '(max-width: 650px) and (orientation: portrait)'
const storageFallback = new Map()
const initialLocationKey = window.history.state?.key ?? 'default'
let hasMountedContents = false

function isHistoryReturn(navigationType, key) {
  if (navigationType !== 'POP') return false
  if (hasMountedContents || key !== initialLocationKey) return true
  return performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
}

function readSession(key) {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return storageFallback.get(key)
  }
}

function writeSession(key, value) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    storageFallback.set(key, value)
  }
}

function subscribeToMobileReader(callback) {
  const query = matchMedia(mobileReaderQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function isMobileReader() {
  return matchMedia(mobileReaderQuery).matches
}

const DiaryPages = memo(function DiaryPages({ letter, inactivePage, rememberCategory }) {
  return (
    <>
      <div className="diary-page diary-page-left" inert={inactivePage === 0}>
        <img className="diary-peek" src={`${assets}/web/ghost.webp`} width={214} height={288} decoding="async" alt="" />
        <figure className="diary-polaroid">
          <img src={`${assets}/web/monthly-reading.webp`} width={724} height={543} decoding="async" alt="거울에 비친 월간유령 〈우리들〉 시나리오 낭독 모임" />
          <figcaption><time dateTime="2026-03-07">2026.03.07</time></figcaption>
        </figure>
        <img className="diary-art diary-intro" src={`${handwriting}/promise.png`} width={853} height={321} decoding="async" alt="유령이 두고 간 물건과, 다시 만나자는 약속." />
        <img className="diary-art diary-left-star" src={`${handwriting}/star-01.png`} width={113} height={127} decoding="async" alt="" />
        <img className="diary-art diary-monthly-note" src={`${handwriting}/monthly-ghost.png`} width={597} height={335} decoding="async" alt="월간유령" />
        <img className="diary-art diary-outdoor-strip" src={`${assets}/web/ghost-outdoor-strip.webp`} width={228} height={940} decoding="async" alt="야외에서 찍은 선글라스 유령의 세로 네컷 사진" />
        <img className="diary-art diary-spiral" src={`${handwriting}/spiral-02.png`} width={196} height={141} decoding="async" alt="" />
        <img className="diary-art diary-letter-arrow" src={`${handwriting}/arrow-up.png`} width={182} height={182} decoding="async" alt="" />
        <Link className="diary-envelope" to="/contents/monthly-ghost" ref={letter}
          aria-label="월간유령" onClick={(event) => rememberCategory(event, 0)}>
          <span className="diary-letter">
            <span className="diary-category-label">
              <small className="diary-category-number" aria-hidden="true">01.</small>
              <strong className="diary-category-title">월간유령</strong>
            </span>
          </span>
          <span className="diary-envelope-pocket" aria-hidden="true" />
          <img className="diary-envelope-stamp" src={`${assets}/stamps/stamp_25.png`} width={120} height={145} decoding="async" alt="" />
        </Link>
      </div>
      <div className="diary-page diary-page-right" inert={inactivePage === 1}>
        <figure className="diary-pinned-ticket">
          <img src={`${assets}/tickets/ticket_03.png`} width={242} height={112} decoding="async" alt="유령영화제 티켓 3번" />
        </figure>
        <img className="diary-art diary-keep" src={`${handwriting}/keep-close.png`} width={703} height={400} decoding="async" alt="마음에 드는 것은 곁에 두세요." />
        <img className="diary-art diary-goods-arrow" src={`${handwriting}/arrow-down.png`} width={177} height={213} decoding="async" alt="" />
        <Link className="diary-postcard" to="/contents/goods"
          aria-label="굿즈" onClick={(event) => rememberCategory(event, 1)}>
          <span className="diary-postcard-heading">POST CARD</span>
          <span className="diary-category-label diary-postcard-label">
            <small className="diary-category-number" aria-hidden="true">02.</small>
            <strong className="diary-category-title">굿즈</strong>
          </span>
          <img className="diary-postcard-stamp" src={`${assets}/stamps/stamp_23.png`} width={120} height={144} decoding="async" alt="" />
          <img className="diary-postcard-stamp diary-postcard-stamp-second" src={`${assets}/stamps/stamp_51.png`} width={120} height={146} decoding="async" alt="" />
          <span className="diary-postcard-address">지구 어딘가의 당신에게</span>
        </Link>
        <div className="diary-keepsakes">
          <img className="diary-art diary-keepsake-goods" src={`${assets}/goods/ghost-cinema-sticker.png`} width={294} height={295} decoding="async" alt="2022년 도장 굿즈" />
          <img className="diary-art diary-keepsake-four-cut" src={`${assets}/web/ghost-four-cut.webp`} width={392} height={580} decoding="async" alt="유령과 상상 영화제 네컷 사진" />
          <img className="diary-art diary-portrait" src={`${assets}/web/ghost-id.webp`} width={561} height={701} decoding="async" alt="파란 배경의 유령 증명사진" />
          <img className="diary-art diary-studio" src={`${handwriting}/photo-studio.png`} width={551} height={480} decoding="async" alt="사진관에 다녀왔어요. 2025.10.02" />
          <img className="diary-art diary-keepsake-caption" src={`${handwriting}/goods.png`} width={460} height={274} decoding="async" alt="" />
          <img className="diary-art diary-right-star" src={`${handwriting}/star-03.png`} width={119} height={109} decoding="async" alt="" />
        </div>
      </div>
    </>
  )
})

export default function ContentsPage() {
  const { key } = useLocation()
  const navigationType = useNavigationType()
  // Store the page per history entry without navigating on every swipe.
  const pageKey = `egoff:contents:page:${key}`
  const [restoring] = useState(() =>
    isHistoryReturn(navigationType, key) && readSession(pageKey) != null)
  const [phase, setPhase] = useState(() =>
    restoring || matchMedia(reducedMotion).matches ? 'open' : 'closed')
  const [page, setPage] = useState(() => restoring && readSession(pageKey) === '1' ? 1 : 0)
  const mobileReader = useSyncExternalStore(subscribeToMobileReader, isMobileReader)
  const cover = useRef(null)
  const spread = useRef(null)
  const letter = useRef(null)
  const restoreFocus = useRef(false)
  const swipe = useRef(null)
  const suppressClickUntil = useRef(0)

  const rememberCategory = useCallback((event, index) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
    writeSession(pageKey, String(index))
  }, [pageKey])

  useEffect(() => {
    hasMountedContents = true
    for (const image of spread.current.querySelectorAll('img')) {
      // Prime the decoded pixels while the cover is still visible.
      image.decode().catch(() => {})
    }
  }, [])

  useEffect(() => {
    writeSession(pageKey, String(page))
  }, [pageKey, page])

  useEffect(() => {
    if (phase !== 'closed') return
    const timer = setTimeout(() => {
      restoreFocus.current = document.activeElement === cover.current
      setPhase('opening')
    }, 2000)
    return () => clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'open' && restoreFocus.current && document.activeElement === document.body) {
      letter.current?.focus({ preventScroll: true })
    }
  }, [phase])

  function openBook(event) {
    restoreFocus.current = event.detail === 0
    setPhase('opening')
  }

  function startSwipe(event) {
    swipe.current = null
    if (!mobileReader || phase !== 'open' || event.touches.length !== 1) return
    const touch = event.touches[0]
    swipe.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY }
    suppressClickUntil.current = 0
  }

  function endSwipe(event) {
    const start = swipe.current
    swipe.current = null
    if (!start || event.touches.length) return
    const touch = Array.from(event.changedTouches).find((item) => item.identifier === start.id)
    if (!touch) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) return

    // A swipe can start on a link. Ignore any click synthesized for that gesture.
    suppressClickUntil.current = performance.now() + 400
    setPage(dx < 0 ? 1 : 0)
  }

  function preventSwipeClick(event) {
    if (event.detail === 0 || performance.now() >= suppressClickUntil.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section className="diary-preview" aria-label={title} data-phase={phase}>
      <div className="diary-perspective">
        <div className="diary-book" data-page={page}>
          <div className="diary-reader" onTouchStart={startSwipe} onTouchEnd={endSwipe}
            onTouchCancel={() => { swipe.current = null }} onClickCapture={preventSwipeClick}>
            <div className="diary-spread-frame">
              <div className="diary-spread" ref={spread} inert={phase !== 'open'}>
                <DiaryPages letter={letter} inactivePage={mobileReader ? 1 - page : null}
                  rememberCategory={rememberCategory} />
              </div>
              <div className="diary-ribbon" aria-hidden="true" />
              <div className="diary-tabs" aria-hidden="true">
                <span className="diary-tab diary-tab-yellow" />
                <span className="diary-tab diary-tab-pink" />
                <span className="diary-tab diary-tab-blue" />
              </div>
            </div>
          </div>

          {phase !== 'open' && (
            <>
              <div className="diary-block" aria-hidden="true" />
              <div className="diary-turn diary-leaf diary-leaf-last" aria-hidden="true"
                onAnimationEnd={(event) => {
                  if (event.target === event.currentTarget) setPhase('open')
                }}>
                <span className="diary-leaf-edge" />
              </div>
              <div className="diary-turn diary-leaf diary-leaf-first" aria-hidden="true">
                <span className="diary-leaf-edge" />
              </div>
              <div className="diary-turn diary-cover">
                <div className="diary-cover-back" aria-hidden="true" />
                <button className="diary-cover-front" type="button" ref={cover}
                  inert={phase !== 'closed'} onClick={openBook} aria-label={`${title} 펼치기`}>
                  <img className="diary-cover-title" src={`${handwriting}/title.png`} width={726} height={150} decoding="async" alt={title} />
                  <img className="diary-cover-sticker diary-cover-sticker-round" src={`${assets}/web/jitteoyuyeong.webp`} width={418} height={418} decoding="async" alt="" />
                  <img className="diary-cover-sticker diary-cover-sticker-black" src={`${assets}/web/egoff.webp`} width={418} height={418} decoding="async" alt="" />
                  <img className="diary-cover-doodle diary-cover-star-first" src={`${handwriting}/star-01.png`} width={113} height={127} decoding="async" alt="" />
                  <img className="diary-cover-doodle diary-cover-star-second" src={`${handwriting}/star-02.png`} width={136} height={107} decoding="async" alt="" />
                </button>
              </div>
            </>
          )}
        </div>
        {mobileReader && phase === 'open' && (
          <nav className="diary-page-controls" aria-label="책 페이지 이동">
            <button type="button" aria-label="이전 페이지" aria-disabled={page === 0}
              onClick={() => setPage(0)}>‹</button>
            <span className="diary-page-indicator" role="status"
              aria-label={page === 0 ? '1 / 2, 월간유령' : '2 / 2, 굿즈'}>
              <span aria-hidden="true">{page === 0 ? '● ○' : '○ ●'}</span>
            </span>
            <button type="button" aria-label="다음 페이지" aria-disabled={page === 1}
              onClick={() => setPage(1)}>›</button>
          </nav>
        )}
      </div>
    </section>
  )
}
