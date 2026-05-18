import { useEffect } from 'react'

export function use3DEffects() {
  useEffect(() => {
    // 1. SCROLL REVEAL OBSERVER
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          obs.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // 2. PARALLAX
    let parallaxActive = true
    function parallaxTick() {
      if (!parallaxActive) return
      if (window.innerWidth > 768) {
        document.querySelectorAll('[data-parallax]').forEach(img => {
          if (!img.parentElement) return
          const rect = img.parentElement.getBoundingClientRect()
          const mid = rect.top + rect.height / 2 - window.innerHeight / 2
          const shift = mid * 0.06
          img.style.transform = `scale(1.06) translateY(${shift}px)`
        })
      }
      requestAnimationFrame(parallaxTick)
    }
    requestAnimationFrame(parallaxTick)

    // 3. MOUSE TILT
    function makeTilt(selector, maxDeg = 5, zDepth = 8) {
      if (window.innerWidth <= 768) return
      
      document.querySelectorAll(selector).forEach(card => {
        let tx = 0, ty = 0, cx = 0, cy = 0, active = false, raf

        function lerpTilt() {
          if (window.innerWidth <= 768) {
            card.style.transform = ''
            card.style.boxShadow = ''
            return
          }
          tx += (cx - tx) * 0.12
          ty += (cy - ty) * 0.12
          card.style.transform = `perspective(1000px) rotateX(${ty}deg) rotateY(${tx}deg) translateZ(${zDepth}px)`
          card.style.boxShadow = `${-tx * 2}px ${ty * 2}px 28px rgba(0,0,0,0.10)`
          if (active || Math.abs(cx) > 0.01 || Math.abs(cy) > 0.01) {
            raf = requestAnimationFrame(lerpTilt)
          }
        }

        const onMouseMove = (e) => {
          if (window.innerWidth <= 768) return
          const r = card.getBoundingClientRect()
          const nx = (e.clientX - r.left) / r.width - 0.5
          const ny = (e.clientY - r.top) / r.height - 0.5
          cx = nx * maxDeg * 2
          cy = -ny * maxDeg
          if (!active) { active = true; lerpTilt() }
        }

        const onMouseLeave = () => {
          if (window.innerWidth <= 768) return
          active = false
          cx = 0; cy = 0
          card.style.transition = 'transform 0.7s cubic-bezier(0.16,1,0.3,1), box-shadow 0.7s ease'
          card.style.transform = ''
          card.style.boxShadow = ''
          setTimeout(() => { if (card) card.style.transition = '' }, 700)
        }

        card.addEventListener('mousemove', onMouseMove)
        card.addEventListener('mouseleave', onMouseLeave)
        
        // Save cleanup functions on the element if needed, though they act mostly isolated
        card._tiltCleanup = () => {
          card.removeEventListener('mousemove', onMouseMove)
          card.removeEventListener('mouseleave', onMouseLeave)
        }
      })
    }

    // Small delay to ensure React elements are painted
    setTimeout(() => {
      // Observe both old sr-* classes AND new .reveal class from reference HTML
      const revealElements = document.querySelectorAll(
        '.reveal, .sr-3d, .sr-left, .sr-right, .gallery-item, .wic-item, .process-step'
      )
      revealElements.forEach((el, i) => {
        // Apply staggered delay to .reveal elements for a natural cascade
        if (el.classList.contains('reveal') && !el.style.transitionDelay) {
          el.style.transitionDelay = `${(i % 4) * 0.1}s`
        }
        observer.observe(el)
      })

      // Lower threshold so elements in view immediately show
      const heroEl = document.querySelector('#hero .hero-left')
      const heroRight = document.querySelector('#hero .hero-right')
      if (heroEl) { heroEl.classList.add('visible') }
      if (heroRight) { setTimeout(() => heroRight.classList.add('visible'), 200) }

      makeTilt('.why-card', 4, 6)
      makeTilt('.service-card', 3, 5)
      makeTilt('.initiative', 3, 4)
      makeTilt('.partner-badge', 5, 8)
      makeTilt('.founder-img-wrap', 4, 10)

      // 4. HERO - smooth cursor follow
      const hero = document.querySelector('#hero')
      const heroWrap = document.querySelector('.hero-img-wrap')
      if (hero && heroWrap && window.innerWidth > 768) {
        let hx = 0, hy = 0, thx = 0, thy = 0, heroRaf

        function heroLerp() {
          hx += (thx - hx) * 0.07
          hy += (thy - hy) * 0.07
          heroWrap.style.transform = `perspective(1400px) rotateY(${hx}deg) rotateX(${hy}deg) translateZ(0)`
          if (Math.abs(thx - hx) > 0.02 || Math.abs(thy - hy) > 0.02) {
            heroRaf = requestAnimationFrame(heroLerp)
          } else {
            heroRaf = null
          }
        }

        hero.addEventListener('mousemove', (e) => {
          if (window.innerWidth <= 768) return
          const r = heroWrap.getBoundingClientRect()
          const nx = (e.clientX - r.left - r.width / 2) / (r.width / 2)
          const ny = (e.clientY - r.top - r.height / 2) / (r.height / 2)
          thx = nx * 7
          thy = -ny * 4
          if (!heroRaf) heroLerp()
        })

        hero.addEventListener('mouseleave', () => {
          if (window.innerWidth <= 768) return
          thx = 0; thy = 0
          if (!heroRaf) heroLerp()
        })
      }
    }, 100)

    // Cleanup
    return () => {
      observer.disconnect()
      parallaxActive = false
    }
  }, []) // Empty dependency array as we want to run once on mount
}
