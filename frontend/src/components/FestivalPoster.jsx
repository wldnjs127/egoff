import { useState } from 'react'

export default function FestivalPoster({ src, alt, loading }) {
  const [failedSrc, setFailedSrc] = useState(null)
  return src && failedSrc !== src ? (
    <img src={src} alt={alt ?? ''} loading={loading} onError={() => setFailedSrc(src)} />
  ) : (
    <div className="festival-poster-placeholder" role="img" aria-label={alt ? `${alt} 준비 중` : '포스터 준비 중'}>준비 중</div>
  )
}
