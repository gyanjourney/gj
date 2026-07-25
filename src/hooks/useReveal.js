import { useEffect, useRef, useState } from 'react'

// Attach the returned ref to any element; `inView` flips to true once it
// scrolls into the viewport and stays true (one-shot reveal, like the
// Blade/vanilla-JS version's IntersectionObserver).
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Already handled by the lazy initial state above — nothing to observe.
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}
