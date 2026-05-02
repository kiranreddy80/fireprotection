import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — returns [ref, visible] where `visible` flips to true
 * the first time the element enters the viewport. Pair with the `.reveal`
 * or `.reveal-stagger` CSS rules in global.css.
 */
export default function useReveal({ threshold = 0.15 } = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.unobserve(node)
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}
