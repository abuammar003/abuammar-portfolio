import { useRef, useState } from 'react'
import resume from '../../assets/Abu_Ammar_Akber_Shah_Resume.pdf'
import { EMAIL, socials } from '../../data/site'
import Icon from '../Icon'
import SplitHeading from '../Reveal/SplitHeading'
import Footer from '../Footer/Footer'
import './Contact.css'

export default function Contact() {
  const [msg, setMsg] = useState('')
  const addr = useRef(null)
  const timer = useRef(null)

  const say = (m) => {
    setMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(''), 2200)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      say('Email copied')
    } catch {
      const r = document.createRange()
      r.selectNodeContents(addr.current)
      const s = window.getSelection()
      s.removeAllRanges(); s.addRange(r)
      say('Email selected. Copy it from your keyboard.')
    }
  }

  return (
    <section id="contact" className="sec contact">
      <div className="wrap">
        <SplitHeading text="Let's build something" em="great." />
        <a className="big-mail" ref={addr} href={`mailto:${EMAIL}`} data-rv>{EMAIL}</a>
        <div className="c-row" data-rv>
          <button className="btn solid" type="button" onClick={copy} data-magnet><Icon name="copy" />Copy email</button>
          <a className="btn" href={resume} download="Abu_Ammar_Akber_Shah_Resume.pdf" data-magnet>Download CV</a>
          <span className={`toast${msg ? ' on' : ''}`} role="status">{msg}</span>
        </div>
        <div className="info" data-rv>
          <div><small>Phone</small><span>+91 8180951252</span></div>
          <div><small>Location</small><span>Maharashtra, India</span></div>
          <div><small>Availability</small><span>Freelance and full-time</span></div>
        </div>
        <ul className="soc" data-rv>
          {socials.map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} fill={s.fill} />{s.label}</a></li>
          ))}
        </ul>
      </div>
      <Footer />
    </section>
  )
}
