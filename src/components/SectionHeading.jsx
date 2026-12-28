import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SectionHeading({ children, action, to }) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      {action && <Link className="text-link" to={to}>{action}<ArrowUpRight size={14} /></Link>}
    </div>
  )
}
