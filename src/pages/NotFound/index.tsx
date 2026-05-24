import { Link } from 'react-router'
import SvgIcon from '@/components/SvgIcon'

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6 rounded-3xl border border-slate-200 bg-white px-8 py-16 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <SvgIcon type="iconify" name="lucide:file-warning" size={28} />
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">404</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">页面不存在</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">你访问的路径没有命中当前脚手架的路由配置。</p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          <SvgIcon type="iconify" name="lucide:house" size={16} />
          返回首页
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage