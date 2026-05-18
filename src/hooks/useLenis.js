import { useEffect } from 'react'

export function useLenis() {
  useEffect(() => {
    // Dynamically import Lenis to avoid SSR issues
    import('lenis').then(({ Lenis }) => {
      const lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.1,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)

      return () => {
        lenis.destroy()
      }
    })
  }, [])
}
