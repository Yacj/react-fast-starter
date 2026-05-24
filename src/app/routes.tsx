import type { LazyExoticComponent, ComponentType } from 'react'
import { HomePage, LoginPage, NotFoundPage } from '@/app/lazyPages'

export interface RouteMeta {
  title?: string
  auth?: boolean
  guestOnly?: boolean
}

export interface AppRouteConfig {
  path?: string
  index?: boolean
  layout?: 'basic' | 'blank'
  component: LazyExoticComponent<ComponentType<unknown>>
  meta?: RouteMeta
}

export const appRoutes: AppRouteConfig[] = [
  {
    index: true,
    layout: 'basic',
    component: HomePage,
    meta: {
      title: '首页',
      auth: true,
    },
  },
  {
    path: '/login',
    layout: 'blank',
    component: LoginPage,
    meta: {
      title: '登录',
      guestOnly: true,
    },
  },
  {
    path: '*',
    layout: 'blank',
    component: NotFoundPage,
    meta: {
      title: '页面不存在',
    },
  },
]