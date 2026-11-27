import { useEffect, useRef, useState } from 'react'
import { getShopCategoryLabel } from '../data/shop.js'
import useContentRequest from '../hooks/useContentRequest.js'

export default function ShopProductModal({ product: summary, returnFocus, onClose }) {
  const dialogRef = useRef(null)
  const { data, status, retry } = useContentRequest(`/${summary.id}`)
  const product = data ?? summary
  const [failedSrc, setFailedSrc] = useState(null)
  const isGoods = product.category === 'goods'
  const url = status === 'ready' ? product.externalUrl : null

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
    }
  }, [returnFocus])

  function closeOnBackdrop(event) {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
  }

  function keepFocusInModal(event) {
    if (event.key !== 'Tab' || event.ctrlKey || event.metaKey || event.altKey) return
    const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0)
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <dialog className="shop-product-modal" ref={dialogRef} aria-labelledby="shop-modal-title" onCancel={(event) => { event.preventDefault(); onClose() }} onClick={closeOnBackdrop} onKeyDown={keepFocusInModal}>
      <button className="shop-modal-close" type="button" onClick={onClose} aria-label="상품 상세 닫기">닫기 ×</button>
      <div className="shop-modal-layout">
        <div className="shop-modal-image">
          {product.imageUrl && failedSrc !== product.imageUrl ? <img src={product.imageUrl} alt={product.imageAlt ?? ''} onError={() => setFailedSrc(product.imageUrl)} /> : <span>이미지 준비 중</span>}
        </div>
        <div className="shop-modal-info">
          <p className="shop-product-type">{getShopCategoryLabel(product.category)}</p>
          <h2 id="shop-modal-title">{product.name}</h2>
          {status === 'loading' && <p role="status">콘텐츠 정보를 불러오는 중입니다.</p>}
          {status === 'error' && <div role="alert"><p>콘텐츠 정보를 불러오지 못했습니다.</p><button type="button" onClick={retry}>다시 시도</button></div>}
          {status === 'missing' && <p role="status">공개된 콘텐츠를 찾을 수 없습니다.</p>}
          {status === 'ready' && product.description && <p className="shop-modal-description">{product.description}</p>}
          {url && <a className="shop-store-link" href={url} target="_blank" rel="noopener noreferrer">{isGoods ? '구매하러 가기' : '모임 신청하기'}<span className="shop-sr-only"> (새 탭)</span></a>}
        </div>
      </div>
    </dialog>
  )
}
