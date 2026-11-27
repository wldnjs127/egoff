import { useState } from 'react'

export default function FilmImage({ src, alt, className, detail = false }) {
  const [failedSrc, setFailedSrc] = useState(null)
  return src && failedSrc !== src ? (
    <img src={src} alt={alt ?? ''} className={className} loading="lazy" onError={() => setFailedSrc(src)} />
  ) : (
    <div className={detail ? 'film-detail-placeholder' : 'film-thumbnail film-thumbnail-placeholder'} role="img" aria-label="이미지 준비 중">{detail ? '이미지 준비 중' : '스틸 준비 중'}</div>
  )
}
