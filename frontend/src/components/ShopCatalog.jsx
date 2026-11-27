import { useState } from 'react'
import { getSmartStoreUrl, getShopCategoryLabel, shopCategories, shopStoreHomeUrl } from '../data/shop.js'
import ShopProductModal from './ShopProductModal.jsx'

export default function ShopCatalog({ products, status, category, onCategoryChange, onRetry, storeUrl = shopStoreHomeUrl }) {
  const [selection, setSelection] = useState(null)
  const filtered = products.filter((product) => product.category === category)
  const mainStoreUrl = getSmartStoreUrl(storeUrl)

  const monthly = category === 'monthly'

  return (
    <>
      <header className="shop-category-card">
        <div className={`shop-category-type shop-category-type-${category}`} aria-hidden="true">
          <span className="shop-category-number">{monthly ? '01.' : '02.'}</span>
        </div>
        <div className="shop-category-caption">
          <h1>{getShopCategoryLabel(category)}</h1>
          {monthly
            ? <p>가끔은 유령도 약속을 잡습니다.</p>
            : <p>영화제가 끝나도 남아 있는 것들.</p>}
          {!monthly && (
            <div className="shop-store-entry">
              {mainStoreUrl ? (
                <a className="shop-store-link" href={mainStoreUrl} target="_blank" rel="noopener noreferrer">
                  굿즈샵 바로가기 ↗︎<span className="shop-sr-only"> (새 탭)</span>
                </a>
              ) : (
                <>
                  <button className="shop-store-link" type="button" disabled aria-describedby="shop-store-unavailable">굿즈샵 바로가기 ↗︎</button>
                  <span id="shop-store-unavailable">스토어 오픈 준비 중</span>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="shop-shelf" aria-labelledby="shop-shelf-title">
        <div className="shop-shelf-heading">
          <h2 id="shop-shelf-title">작은 수집 목록</h2>
        </div>
        <div className="shop-filter-row">
          <div className="shop-filters" role="group" aria-label="상품 카테고리">
            {shopCategories.filter((entry) => entry.id !== 'all').map((entry) => (
              <button key={entry.id} type="button" aria-pressed={category === entry.id} onClick={() => onCategoryChange?.(entry.id)}>{entry.label}</button>
            ))}
          </div>
          {status === 'ready' && <p className="shop-result-count" role="status">{filtered.length}개의 콘텐츠</p>}
        </div>


        <div aria-busy={status === 'loading'}>
          {status === 'loading' && <p className="shop-state" role="status">진열대를 살펴보는 중입니다.</p>}
          {status === 'error' && (
            <div className="shop-state" role="alert">
              <h3>목록을 불러오지 못했습니다.</h3>
              {onRetry && <button type="button" onClick={onRetry}>다시 시도</button>}
            </div>
          )}
          {status === 'ready' && (filtered.length ? (
            <ul className="shop-product-grid" aria-label="상품과 모임 목록">
              {filtered.map((product) => {
                const content = (
                  <>
                    <div className="shop-product-art">
                      {product.imageUrl ? (
                        <><img src={product.imageUrl} alt={product.imageAlt ?? ''} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.hidden = false }} /><span className="shop-image-placeholder" hidden>이미지 준비 중</span></>
                      ) : (
                        <span className="shop-image-placeholder">이미지 준비 중</span>
                      )}
                    </div>
                    <div className="shop-product-info">
                      <p className="shop-product-type">{getShopCategoryLabel(product.category)}</p>
                      <h3>{product.name}</h3>
                    </div>
                  </>
                )
                return (
                  <li className="shop-product-card" key={product.id}>
                    <button type="button" aria-haspopup="dialog" aria-label={`${product.name} 상세 보기`} onClick={(event) => setSelection({ product, trigger: event.currentTarget })}>{content}</button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="shop-state" role="status">
              <h3>이 진열대는 아직 비어 있습니다.</h3>
              <p>다른 카테고리를 살펴보세요.</p>
              <button type="button" onClick={() => onCategoryChange?.('all')}>전체 목록 보기</button>
            </div>
          ))}
        </div>
        {category !== 'monthly' && <p className="shop-footnote">굿즈 구매는 상품별 네이버 스마트스토어에서 진행합니다.</p>}
      </section>
      {selection && (
        <ShopProductModal product={selection.product} returnFocus={selection.trigger} onClose={() => setSelection(null)} />
      )}
    </>
  )
}
