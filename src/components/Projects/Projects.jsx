import { projects, smallProject as s } from '../../data/projects'
import Icon from '../Icon'
import SplitHeading from '../Reveal/SplitHeading'
import ProjectCard from './ProjectCard'
import './Projects.css'

export default function Projects() {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <div className="work-head">
          <SplitHeading text="Personal projects" />
          <p className="lead" data-rv>Four live projects I built on my own, all with source code. Click any screenshot to open the live site.</p>
        </div>

        <div className="stack">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}

          <article className="pcard small" style={{ '--i': projects.length }}>
            <a className="frame" href={s.live} target="_blank" rel="noopener noreferrer" data-cursor aria-label={`Play ${s.title}`}>
              <img src={s.image} alt={s.imageAlt} loading="lazy" />
            </a>
            <div className="meta"><h3>{s.title}</h3><p>{s.description}</p></div>
            <div className="row">
              <a className="btn solid sm" href={s.live} target="_blank" rel="noopener noreferrer">Play it <Icon name="arrow" /></a>
              <a className="btn sm" href={s.github} target="_blank" rel="noopener noreferrer"><Icon name="gh" fill />Code</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
