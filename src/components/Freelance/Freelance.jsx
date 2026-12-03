import { services, steps } from '../../data/site'
import Icon from '../Icon'
import SplitHeading from '../Reveal/SplitHeading'
import './Freelance.css'

export default function Freelance() {
  return (
    <section className="sec" id="freelance">
      <div className="wrap">
        <div className="fl-head">
          <div>
            <p className="pill" data-rv><span className="dot"></span>Taking on new freelance projects</p>
            <SplitHeading text="Need a website or web app built?" em="Let's talk." />
          </div>
          <p className="lead" data-rv>
            I work on freelance projects and I'm open to new ones. If you need a fast, responsive website or web app built with <b>React or the MERN stack</b>, tell me what you're building and I'll tell you how I'd do it.
          </p>
        </div>

        <ul className="svc">
          {services.map((s) => (
            <li key={s.title} data-rv>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="tg">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </li>
          ))}
        </ul>

        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={s.title} data-rv>
              <b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="cta-bar" data-rv>
          <h3>Have a project in mind?</h3>
          <a className="btn" href="#contact" data-magnet>Start a project <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  )
}
