import { Link } from 'react-router'
import SvgIcon from '@/components/SvgIcon'

const NotFoundPage = () => {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center gap-6 rounded-3xl border border-slate-200 bg-white px-8 py-16 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-700">
        <SvgIcon type="iconify" name="lucide:file-warning" size={28} />
      </div>
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">页面不存在</h1>
        <p className="mt-3 text-sm text-slate-500">你访问的路径没有命中当前脚手架的路由配置。</p>
      </div>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        <SvgIcon type="iconify" name="lucide:house" size={16} />
        返回首页
      </Link>
    </div>
  )
}

export default NotFoundPage