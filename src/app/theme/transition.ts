import type { ResolvedTheme } from '@/stores/theme'

interface SwitchThemeOptions {
  origin?: { x: number; y: number }
  duration?: number
}

const applyResolvedToDom = (resolved: ResolvedTheme) => {
  const root = document.documentElement
  root.dataset.theme = resolved
  root.style.colorScheme = resolved
  if (resolved === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

const playClipAnimation = (
  pseudoElement: '::view-transition-new(root)' | '::view-transition-old(root)',
  origin: { x: number; y: number },
  duration: number,
  direction: 'reveal' | 'collapse',
) => {
  const root = document.documentElement
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  )
  const small = `circle(0px at ${origin.x}px ${origin.y}px)`
  const big = `circle(${radius}px at ${origin.x}px ${origin.y}px)`
  const keyframes = direction === 'reveal' ? [small, big] : [big, small]

  return root.animate(
    {
      clipPath: keyframes,
    },
    {
      duration,
      easing: 'ease-in-out',
      pseudoElement,
    },
  )
}

export const playThemeTransition = (
  resolved: ResolvedTheme,
  options: SwitchThemeOptions = {},
) => {
  const duration = options.duration ?? 480
  const origin = options.origin ?? {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  }

  const startViewTransition = (
    document as Document & {
      startViewTransition?: (callback: () => void | Promise<void>) => {
        ready: Promise<void>
        finished: Promise<void>
      }
    }
  ).startViewTransition

  if (typeof startViewTransition !== 'function') {
    applyResolvedToDom(resolved)
    return Promise.resolve()
  }

  const goingDark = resolved === 'dark'
  const root = document.documentElement
  if (goingDark) {
    root.dataset.themeTransition = 'to-dark'
  } else {
    root.dataset.themeTransition = 'to-light'
  }

  const transition = startViewTransition.call(document, () => {
    applyResolvedToDom(resolved)
  })

  return transition.ready
    .then(() => {
      const animation = goingDark
        ? playClipAnimation('::view-transition-old(root)', origin, duration, 'collapse')
        : playClipAnimation('::view-transition-new(root)', origin, duration, 'reveal')
      return animation.finished.catch(() => undefined)
    })
    .catch(() => {
      applyResolvedToDom(resolved)
    })
    .finally(() => {
      delete root.dataset.themeTransition
    })
}

export { applyResolvedToDom }