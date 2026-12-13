import type { MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = {
  id: string
  className?: string
  children: ReactNode
  onClick?: MouseEventHandler
  current?: boolean
}

export default function NavAnchor({ id, className, children, onClick, current }: Props) {
  return (
    <Link
      to={{ pathname: '/', hash: `#${id}` }}
      className={className}
      onClick={onClick}
      aria-current={current ? 'location' : undefined}
    >
      {children}
    </Link>
  )
}
