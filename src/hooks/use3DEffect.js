import { useRef, useEffect } from 'react'

export function use3DEffect(intensity = 20, options = {}) {
  const {
    scale = 1.05,
    distance = 1000,
    enableShadow = true,
  } = options

  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    element.style.perspective = `${distance}px`
    element.style.transformStyle = 'preserve-3d'

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * -intensity
      const rotateY = ((x - centerX) / centerX) * intensity

      let transform = `perspective(${distance}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`

      element.style.transform = transform

      if (enableShadow) {
        const shadowX = ((x - centerX) / centerX) * 20
        const shadowY = ((y - centerY) / centerY) * 20
        element.style.boxShadow = `${shadowX * 2}px ${shadowY * 2}px 40px rgba(0, 0, 0, 0.3)`
      }
    }

    const handleMouseLeave = () => {
      element.style.transform = `perspective(${distance}px) rotateX(0) rotateY(0) scale(1)`
      element.style.boxShadow = 'none'
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)
    element.style.transition = 'transform 0.1s ease-out, box-shadow 0.1s ease-out'

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [intensity, scale, distance, enableShadow])

  return ref
}

