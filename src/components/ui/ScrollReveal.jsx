import { useEffect, useRef, useState } from 'react'

const variantClasses = {
  unfurl: {
    hidden: 'opacity-0 translate-y-6 scale-[0.985]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  'slide-left': {
    hidden: 'opacity-0 -translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  'slide-right': {
    hidden: 'opacity-0 translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  'reveal-line': {
    hidden: 'opacity-0 scale-x-0 origin-left',
    visible: 'opacity-100 scale-x-100 origin-left',
  },
}

export default function ScrollReveal({
  children,
  variant = 'unfurl',
  delay = 0,
  duration = 650,
  className = '',
  threshold = 0.14,
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const state = variantClasses[variant] || variantClasses.unfurl

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all will-change-transform ${isVisible ? state.visible : state.hidden} ${className}`}
    >
      {children}
    </div>
  )
}
