import { useId } from 'react'
import './PageTitle.css'

export default function PageTitle({ title, description, id, as: Heading = 'h1', compact = false, children }) {
  const generatedId = useId()
  return (
    <header className={`page-title${compact ? ' page-title-compact' : ''}`}>
      <Heading id={id ?? generatedId} className="page-title-heading">{title}</Heading>
      {description && <p className="page-title-description">{description}</p>}
      {children}
    </header>
  )
}
