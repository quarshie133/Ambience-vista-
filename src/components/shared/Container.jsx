import { forwardRef } from 'react'

const Container = forwardRef(({
  children,
  className = '',
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={`
        max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
})

Container.displayName = 'Container'

export default Container
