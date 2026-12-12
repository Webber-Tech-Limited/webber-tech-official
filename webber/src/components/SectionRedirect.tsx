import { Navigate, useLocation } from 'react-router-dom'

export default function SectionRedirect({ hash }: { hash: string }) {
  const { search } = useLocation()
  const target = hash.startsWith('#') ? hash : `#${hash}`
  return <Navigate to={{ pathname: '/', search, hash: target }} replace />
}
