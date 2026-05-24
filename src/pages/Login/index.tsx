import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import SvgIcon from '@/components/SvgIcon'
import { login } from '@/services/user'
import { useUserStore } from '@/stores/user'

const isSafeRedirect = (target: string) => {
  return target.startsWith('/') && !target.startsWith('//')
}

const LoginPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setToken, setUserInfo } = useUserStore()
  const redirectTarget = useMemo(() => {
    const raw = searchParams.get('redirect')
    if (!raw) {
      return '/'
    }
    return isSafeRedirect(raw) ? raw : '/'
  }, [searchParams])
  const [form, setForm] = useState({
    username: 'demo',
    password: '123456',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const updateField = (field: 'username' | 'password', value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage('')

    try {
      const response = await login(form)
      setToken(response.data.token)
      setUserInfo(response.data.userInfo)
      await navigate(redirectTarget, { replace: true })
    } catch (error) {
      const message = error instanceof Error ? error.message : '登录失败，请稍后再试'
      setErrorMessage(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-10 transition-colors duration-300 dark:bg-slate-950">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
            <SvgIcon type="iconify" name="lucide:shield-check" size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Login</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">登录到脚手架</h1>
          </div>
        </div>

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            用户名
            <input
              value={form.username}
              onChange={(event) => updateField('username', event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900/40"
              placeholder="请输入用户名"
            />
          </label>

          <label className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            密码
            <input
              type="password"
              value={form.password}
              onChange={(event) => updateField('password', event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900/40"
              placeholder="请输入密码"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            <SvgIcon type="iconify" name={submitting ? 'svg-spinners:90-ring-with-bg' : 'lucide:log-in'} size={18} />
            {submitting ? '登录中...' : '登录'}
          </button>
        </form>

        <div className="mt-5 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          <p>默认演示账号已预填。若本地没有接口，会在这里看到统一错误处理结果。</p>
        </div>

        {errorMessage ? (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">{errorMessage}</div>
        ) : null}
      </section>
    </div>
  )
}

export default LoginPage