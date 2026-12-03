import { experience } from '../../data/site'
import SplitHeading from '../Reveal/SplitHeading'
import './Experience.css'

export default function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="wrap exp">
        <div className="side">
          <SplitHeading text="Experience" />
          <p className="lead" data-rv>Work on a live product, a Computer Science degree and two certifications.</p>
        </div>
        <div className="rows">
          {experience.map((e) => (
            <div className="rw" key={e.title} data-rv>
              <span className="d">{e.date}</span>
              <div>
                <h3>{e.title}</h3>
                <p className="o">{e.org}</p>
                {e.points && <ul className="points">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
