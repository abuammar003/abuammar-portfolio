import { useLayoutEffect, useRef } from 'react'

// Rendered empty; text is written imperatively so the count-up animation can own it.
export default function Counter({ n, dec = 0, inline = false }) {
  const ref = useRef(null)
  useLayoutEffect(() => { if (ref.current) ref.current.textContent = n.toFixed(dec) }, [n, dec])
  return (
    <span ref={ref} data-count={n} data-dec={dec}
      style={inline ? { display: 'inline', margin: 0, font: 'inherit', color: 'inherit' } : undefined}></span>
  )
}
