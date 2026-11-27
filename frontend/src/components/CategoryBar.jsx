import './CategoryBar.css'

export default function CategoryBar({ label, className = '', children }) {
  return (
    <div className="category-bar-shell">
      <nav className={`category-bar ${className}`.trim()} aria-label={label}>{children}</nav>
    </div>
  )
}
