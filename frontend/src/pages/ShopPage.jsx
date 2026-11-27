import { useNavigate } from 'react-router'
import ShopCatalog from '../components/ShopCatalog.jsx'
import useContentRequest from '../hooks/useContentRequest.js'
import { shopCategories } from '../data/shop.js'
import './ShopPage.css'

export default function ShopPage({ category }) {
  const navigate = useNavigate()
  const apiCategory = category === 'monthly' ? 'monthly-ghost' : category
  const { data, status, retry } = useContentRequest(`?category=${apiCategory}`)
  const onCategoryChange = (id) => navigate(shopCategories.find((item) => item.id === id).path)
  return <div className="shop-page">
    <ShopCatalog products={data ?? []} category={category} onCategoryChange={onCategoryChange}
      status={status === 'missing' ? 'error' : status} onRetry={retry} />
  </div>
}
