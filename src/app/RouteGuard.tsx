import { useEffect, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useUserStore } from '@/stores/user'
import type { RouteMeta } from '@/app/routes'
import { APP_TITLE, AUTH_GUARD_ENABLED } from '@/utils/env'

interface RouteGuardProps {
  meta?: RouteMeta
  children: ReactNode
}

const buildLoginRedirect = (pathname: string, search: string, hash: string) => {
  const target = `${pathname}${search}${hash}` || '/'
  const params = new URLSearchParams()
  params.set('redirect', target)
  return `/login?${params.toString()}`
}

const RouteGuard = ({ meta, children }: RouteGuardProps) => {
  const location = useLocation()
  const token = useUserStore((state) => state.token)

  useEffect(() => {
    if (meta?.title) {
      document.title = `${meta.title} · ${APP_TITLE}`
    } else if (APP_TITLE) {
      document.title = APP_TITLE
    }
  }, [meta?.title])

  if (AUTH_GUARD_ENABLED) {
    if (meta?.auth && !token) {
      const target = buildLoginRedirect(location.pathname, location.search, location.hash)
      return <Navigate to={target} replace />
    }

    if (meta?.guestOnly && token) {
      return <Navigate to="/" replace />
    }
  }

  return <>{children}</>
}

export default RouteGuard