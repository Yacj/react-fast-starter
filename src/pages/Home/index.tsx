import { useMemo, useRef, useState, type ChangeEvent } from 'react'
import { useLocalStorageState } from 'ahooks'
import { useNavigate } from 'react-router'
import SvgIcon from '@/components/SvgIcon'
import { logout } from '@/services/user'
import { downloadFile, uploadFile } from '@/services/file'
import { useUserStore } from '@/stores/user'
import { STORAGE_KEYS } from '@/utils/storage'

const HomePage = () => {
  const navigate = useNavigate()
  const { token, userInfo, clearUser } = useUserStore()
  const [note, setNote] = useLocalStorageState<string>(STORAGE_KEYS.HOME_NOTE, {
    defaultValue: '这个区域演示 ahooks 与本地持久化状态。',
  })
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [transferMessage, setTransferMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const userSummary = useMemo(() => {
    if (!userInfo) {
      return '当前还没有登录用户，可以先去登录页填写演示账号。'
    }
    return `${userInfo.nickname}（${userInfo.username}）`
  }, [userInfo])

  const handleLogout = async () => {
    try {
      await logout()
    } catch {
      // 忽略登出接口失败，优先清理本地状态
    }
    clearUser()
    void navigate('/login')
  }

  const handlePickFile = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) {
      return
    }
    setUploadProgress(0)
    setTransferMessage(`正在上传 ${file.name}`)
    try {
      await uploadFile({
        url: '/file/upload',
        file,
        onProgress: (percent) => setUploadProgress(percent),
      })
      setTransferMessage(`已上传 ${file.name}`)
    } catch (error) {
      const message = error instanceof Error ? error.message : '上传失败'
      setTransferMessage(message)
    } finally {
      setUploadProgress(null)
    }
  }

  const handleDownload = async () => {
    setTransferMessage('正在下载示例文件')
    try {
      const result = await downloadFile({
        url: '/file/download',
        params: { name: 'demo.txt' },
        filename: 'demo.txt',
      })
      setTransferMessage(`已下载 ${result.filename}`)
    } catch (error) {
      const message = error instanceof Error ? error.message : '下载失败'
      setTransferMessage(message)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
            <SvgIcon name="user" size={22} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">首页</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">业务脚手架基线已接入</h1>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-sm text-slate-500 dark:text-slate-400">当前用户</p>
            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{userSummary}</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-sm text-slate-500 dark:text-slate-400">Token</p>
            <p className="mt-2 break-all font-mono text-sm text-slate-900 dark:text-slate-100">{token || '暂无 token'}</p>
          </article>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <SvgIcon type="iconify" name="lucide:layout-dashboard" size={18} />
            <span className="text-sm font-medium">ahooks 示例</span>
          </div>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900/40"
            placeholder="输入内容后会自动同步到 localStorage"
          />
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <SvgIcon type="iconify" name="lucide:cloud-upload" size={18} />
              <span className="text-sm font-medium">文件上传 / 下载通道</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">{transferMessage || '空闲'}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePickFile}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <SvgIcon type="iconify" name="lucide:upload" size={16} />
              选择文件上传
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500"
            >
              <SvgIcon type="iconify" name="lucide:download" size={16} />
              下载示例文件
            </button>
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
          </div>

          {uploadProgress !== null ? (
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-500 transition-[width] duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          ) : null}
        </div>
      </section>

      <aside className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">图标与操作示例</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <SvgIcon name="home" size={16} />
            本地 SVG
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <SvgIcon type="iconify" name="mdi:home" size={16} />
            Iconify
          </div>
        </div>

        <div className="mt-8 grid gap-3">
          <button
            type="button"
            onClick={() => void navigate('/login')}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <SvgIcon type="iconify" name="lucide:log-in" size={16} />
            前往登录
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-red-500/40 dark:hover:bg-red-500/10 dark:hover:text-red-300"
          >
            <SvgIcon name="logout" size={16} />
            退出登录
          </button>
        </div>
      </aside>
    </div>
  )
}

export default HomePage