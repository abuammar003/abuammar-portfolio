import { useEffect, useState } from 'react'
import { lenisRef } from '../../lib/motion'
import Icon from '../Icon'
import './Footer.css'

const time = () => {
  try {
    return new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })
  } catch { return '' }
}

export default function Footer() {
  const [t, setT] = useState(time())
  useEffect(() => {
    const id = setInterval(() => setT(time()), 20000)
    return () => clearInterval(id)
  }, [])

  const top = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Abu Ammar. All rights reserved.</span>
        <span className="clock">Maharashtra, India{t && ` · ${t} IST`}</span>
        <button className="top" type="button" onClick={top}><Icon name="up" />Back to top</button>
      </div>
    </footer>
  )
}
