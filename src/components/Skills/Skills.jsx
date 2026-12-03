import { tools } from '../../data/site'
import SplitHeading from '../Reveal/SplitHeading'
import './Skills.css'

export default function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <SplitHeading text="Toolbox" />
        <div className="tools">
          {tools.map((t) => (
            <div key={t.title} data-rv>
              <h3>{t.title}{t.note && <> <small>{t.note}</small></>}</h3>
              <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
