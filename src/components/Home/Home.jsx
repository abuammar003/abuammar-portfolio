import cutout from '../../assets/portfolio_cutout.webp'
import Icon from '../Icon'
import Marquee from '../Marquee/Marquee'
import './Home.css'

export default function Home() {
  return (
    <section className="hero" id="home" style={{ paddingBottom: 0 }}>
      <div className="wrap hero-in">
        <p className="pill"><span className="dot"></span>Open for freelance projects and full-time roles</p>
        <h1 className="mega" aria-label="Abu Ammar">
          <span className="ln l1"><span className="w">Abu</span></span>
          <span className="ln l2"><span className="w">Ammar</span></span>
        </h1>
        <ul className="roles"><li>React.js Developer</li><li>MERN Stack Developer</li><li>Freelance Web Developer</li></ul>
        <div className="stage">
          <div className="disc"></div>
          <img className="cutout" src={cutout} alt="Portrait of Abu Ammar" width="640" height="923" fetchPriority="high" />
        </div>
        <div className="hero-left">
          <p>I build fast, animated websites and web apps for <b>clients and teams</b>. 6 months of internship experience on a live e-commerce product.</p>
          <div className="row">
            <a className="btn solid" href="#contact" data-magnet>Start a project</a>
            <a className="btn" href="#client-work" data-magnet>See my work</a>
          </div>
        </div>
        <a className="badge" href="#contact" aria-label="Available for freelance, contact me" data-magnet>
          <svg className="ring" viewBox="0 0 140 140" aria-hidden="true">
            <defs><path id="circ" d="M70 70m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0" /></defs>
            <text><textPath href="#circ" textLength="344" lengthAdjust="spacing">Available for freelance · Hire me ·</textPath></text>
          </svg>
          <span className="core"><Icon name="arrow" /></span>
        </a>
      </div>
      <Marquee />
    </section>
  )
}
