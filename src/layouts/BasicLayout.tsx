import { NavLink, Outlet } from 'react-router'
import SvgIcon from '@/components/SvgIcon'
import { APP_TITLE } from '@/utils/env'

const navClassName = ({ isActive }: { isActive: boolean }) => {
  return [
    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
    isActive ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ')
}

const BasicLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <SvgIcon name="home" size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{APP_TITLE}</p>
              <p className="text-xs text-slate-500">React Fast Starter</p>
            </div>
          </div>

          <nav className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
            <NavLink to="/" className={navClassName} end>
              <SvgIcon name="home" size={16} />
              首页
            </NavLink>
            <NavLink to="/login" className={navClassName}>
              <SvgIcon type="iconify" name="lucide:log-in" size={16} />
              登录
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default BasicLayout