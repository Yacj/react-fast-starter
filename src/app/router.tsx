/* eslint-disable react-refresh/only-export-components */
import { Suspense, type ReactNode } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import BasicLayout from '@/layouts/BasicLayout'
import RouteGuard from '@/app/RouteGuard'
import { appRoutes, type AppRouteConfig } from '@/app/routes'

const PageLoading = () => {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
      页面加载中...
    </div>
  )
}

const withSuspense = (node: ReactNode) => {
  return <Suspense fallback={<PageLoading />}>{node}</Suspense>
}

const renderElement = (route: AppRouteConfig) => {
  const Component = route.component
  return (
    <RouteGuard meta={route.meta}>
      {withSuspense(<Component />)}
    </RouteGuard>
  )
}

const buildRouteObjects = () => {
  const basicChildren: RouteObject[] = []
  const blankRoutes: RouteObject[] = []

  appRoutes.forEach((route) => {
    const element = renderElement(route)

    if (route.layout === 'blank') {
      blankRoutes.push({
        path: route.path,
        index: route.index,
        element,
      } as RouteObject)
      return
    }

    basicChildren.push({
      path: route.path,
      index: route.index,
      element,
    } as RouteObject)
  })

  return [
    {
      path: '/',
      element: <BasicLayout />,
      children: basicChildren,
    },
    ...blankRoutes,
  ]
}

export const router = createBrowserRouter(buildRouteObjects())