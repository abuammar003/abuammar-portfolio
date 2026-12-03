import { statement, stats } from '../../data/site'
import Counter from './Counter'
import './About.css'

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <p className="statement" id="statement">
          {statement.split(' ').map((w, i, a) => (
            <span key={i}><span className="wd">{w}</span>{i < a.length - 1 ? ' ' : ''}</span>
          ))}
        </p>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <strong>{s.suffix ? <><Counter n={s.n} inline />{s.suffix}</> : <span className="cn"><Counter n={s.n} dec={s.dec} inline /></span>}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
