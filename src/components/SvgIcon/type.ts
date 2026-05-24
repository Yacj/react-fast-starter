interface BaseSvgIconProps {
  className?: string
  size?: number | string
  width?: number | string
  height?: number | string
  color?: string
}

interface LocalSvgIconProps extends BaseSvgIconProps {
  type?: 'local'
  name: string
}

interface IconifySvgIconProps extends BaseSvgIconProps {
  type: 'iconify'
  name: string
}

export type SvgIconProps = LocalSvgIconProps | IconifySvgIconProps