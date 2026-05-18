import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollReveal(options = {}) {
  const {
    delay = 0,
    duration = 0.8,
    type = 'fade-up',
    distance = 50,
    stagger = 0,
    staggerIndex = 0,
  } = options

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const variants = {
    'fade-up': {
      hidden: { opacity: 0, y: distance },
      visible: { opacity: 1, y: 0 },
    },
    'fade-down': {
      hidden: { opacity: 0, y: -distance },
      visible: { opacity: 1, y: 0 },
    },
    'fade-left': {
      hidden: { opacity: 0, x: -distance },
      visible: { opacity: 1, x: 0 },
    },
    'fade-right': {
      hidden: { opacity: 0, x: distance },
      visible: { opacity: 1, x: 0 },
    },
    'fade-scale': {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 },
    },
    'fade-rotate': {
      hidden: { opacity: 0, scale: 0.8, rotate: -10 },
      visible: { opacity: 1, scale: 1, rotate: 0 },
    },
    'sr-3d': {
      hidden: {
        opacity: 0,
        y: distance,
        perspective: '1000px',
        rotateX: 45,
      },
      visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
      },
    },
    'sr-left': {
      hidden: {
        opacity: 0,
        x: -distance,
        rotateY: -15,
      },
      visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
      },
    },
    'sr-right': {
      hidden: {
        opacity: 0,
        x: distance,
        rotateY: 15,
      },
      visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
      },
    },
  }

  const easing = [0.25, 0.46, 0.45, 0.94]

  return {
    ref,
    initial: 'hidden',
    animate: isInView ? 'visible' : 'hidden',
    variants: variants[type] || variants['fade-up'],
    transition: {
      duration,
      delay: delay + (stagger * staggerIndex),
      ease: easing,
    },
  }
}

