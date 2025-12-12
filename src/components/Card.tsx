import './Card.css'

interface CardProps {
  title: string
  description: string
  icon?: string
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export default function Card({ title, description, icon, children, className = '', style }: CardProps) {
  return (
    <div className={`card-component ${className}`} style={style}>
      {icon && <div className="card-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  )
}
