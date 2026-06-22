import {
  createElement,
  type ComponentPropsWithoutRef,
  type ElementType,
  type PropsWithChildren,
} from 'react'

type PanelCardProps<T extends ElementType> = PropsWithChildren<{
  as?: T
  className?: string
}> &
  Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

export function PanelCard<T extends ElementType = 'div'>({
  as,
  children,
  className = '',
  ...props
}: PanelCardProps<T>) {
  const component = as ?? 'div'

  return createElement(component, {
    className: `panel-card ${className}`.trim(),
    ...props,
    children,
  })
}
