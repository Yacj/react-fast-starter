/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import BasicLayout from '@/layouts/BasicLayout'

const HomePage = lazy(() => import('@/pages/Home'))
const LoginPage = lazy(() => import('@/pages/Login'))
const NotFoundPage = lazy(() => import('@/pages/NotFound'))

const PageLoading = () => {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-500">
      页面加载中...
    </div>
  )
}

const withSuspense = (node: ReactNode) => {
  return <Suspense fallback={<PageLoading />}>{node}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<HomePage />),
      },
    ],
  },
  {
    path: '/login',
    element: withSuspense(<LoginPage />),
  },
  {
    path: '*',
    element: withSuspense(<NotFoundPage />),
  },
])