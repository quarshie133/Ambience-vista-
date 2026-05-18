import { forwardRef } from 'react'

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}, ref) => {
  const variants = {
    primary: 'bg-[#E8783A] text-white hover:bg-[#C45E22] transition-colors',
    outline: 'border-2 border-[#E8783A] text-[#E8783A] hover:bg-[#E8783A] hover:text-white transition-colors bg-transparent',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      ref={ref}
      className={`
        font-sans font-medium rounded-lg transition-colors duration-200
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'

export default Button
