import { forwardRef } from 'react'

const Card = forwardRef(({
  children,
  variant = 'light',
  padding = 'p-6',
  className = '',
  ...props
}, ref) => {
  const variants = {
    light: 'bg-white border border-grey shadow-sm hover:shadow-md',
    ghost: 'bg-transparent border border-grey',
  }

  return (
    <div
      ref={ref}
      className={`
        rounded-lg transition-shadow duration-200
        ${variants[variant]} ${padding} ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export default Card
