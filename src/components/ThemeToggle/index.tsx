import { useThemeStore, type ResolvedTheme } from '@/stores/theme'
import { playThemeTransition } from '@/app/theme/transition'
import { notifyThemeAdapters } from '@/app/theme/adapter'
import SvgIcon from '@/components/SvgIcon'

const labelMap: Record<ResolvedTheme, string> = {
  light: '切换到深色',
  dark: '切换到浅色',
}

const ThemeToggle = () => {
  const resolved = useThemeStore((state) => state.resolved)
  const setMode = useThemeStore((state) => state.setMode)
  const next: ResolvedTheme = resolved === 'dark' ? 'light' : 'dark'

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
    await playThemeTransition(next, { origin })
    setMode(next)
    notifyThemeAdapters(next)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={labelMap[resolved]}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
    >
      <SvgIcon
        type="iconify"
        name={resolved === 'dark' ? 'lucide:sun' : 'lucide:moon'}
        size={16}
      />
    </button>
  )
}

export default ThemeToggle