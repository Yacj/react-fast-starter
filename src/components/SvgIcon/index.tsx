import { Icon } from '@iconify/react'
import type { CSSProperties } from 'react'
import type { SvgIconProps } from '@/components/SvgIcon/type'

const normalizeSymbolId = (name: string) => {
  if (name.startsWith('icon-')) {
    return name
  }

  return `icon-${name}`
}

const SvgIcon = (props: SvgIconProps) => {
  const { className, size = 20, width, height, color = 'currentColor' } = props
  const finalWidth = width ?? size
  const finalHeight = height ?? size
  const style: CSSProperties = {
    color,
  }

  if (props.type === 'iconify') {
    return (
      <Icon
        icon={props.name}
        className={className}
        width={finalWidth}
        height={finalHeight}
        color={color}
      />
    )
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      style={style}
      width={finalWidth}
      height={finalHeight}
      viewBox="0 0 1024 1024"
      fill="currentColor"
    >
      <use href={`#${normalizeSymbolId(props.name)}`} />
    </svg>
  )
}

export default SvgIcon