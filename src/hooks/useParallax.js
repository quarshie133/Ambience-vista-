import { useEffect, useRef, useState } from 'react'

export function useParallax(offset = 50) {
  const ref = useRef(null)
  const [scrollY, setScrollY] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }

      rafRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        lastScrollY = window.scrollY
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (ref.current) {
      const parallaxValue = scrollY * (offset / 100)
      ref.current.style.transform = `translate3d(0, ${parallaxValue}px, 0)`
    }
  }, [scrollY, offset])

  return ref
}

