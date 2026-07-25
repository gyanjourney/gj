import { useEffect, useRef, useState } from 'react'

// Animates from 0 -> target once the element scrolls into view.
export default function useCountUp(target, duration = 1800) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function animate() {
      if (started.current) return
      started.current = true

      let start = null
      function step(timestamp) {
        if (!start) start = timestamp
        const progress = Math.min((timestamp - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
        setValue(Math.floor(eased * target))
        if (progress < 1) {
          requestAnimationFrame(step)
        } else {
          setValue(target)
        }
      }
      requestAnimationFrame(step)
    }

    if (!('IntersectionObserver' in window)) {
      animate()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer.unobserve(el)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return [ref, value]
}
