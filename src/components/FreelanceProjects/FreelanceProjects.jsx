import { freelanceProjects } from '../../data/freelanceProjects'
import Icon from '../Icon'
import SplitHeading from '../Reveal/SplitHeading'
import ProjectCard from '../Projects/ProjectCard'
import '../Projects/Projects.css'

// Sits BEFORE the personal Projects section. Fill src/data/freelanceProjects.js to populate it.
export default function FreelanceProjects() {
  const has = freelanceProjects.length > 0
  return (
    <section className="sec" id="client-work">
      <div className="wrap">
        <div className="work-head">
          <SplitHeading text="Freelance projects" />
          <p className="lead" data-rv>
            {has
              ? 'Websites and apps I built for clients. Click a screenshot to see the live site.'
              : "Client work will be listed here. I'm open to new freelance projects."}
          </p>
        </div>

        {has ? (
          <div className="stack">
            {freelanceProjects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} client />)}
          </div>
        ) : (
          <article className="slot" data-rv>
            <div className="meta">
              <span className="cat client">Open slot</span>
              <h3>Your project can be next.</h3>
              <p>Tell me what you want to build. A business site, an online store or a web app all work. We agree on scope and timeline before any work starts.</p>
              <div className="row">
                <a className="btn solid" href="#contact" data-magnet>Start a project <Icon name="arrow" /></a>
                <a className="btn" href="#work" data-magnet>See personal projects</a>
              </div>
            </div>
            <div className="slot-art" aria-hidden="true"><div><b>+</b><span>Your idea goes here</span></div></div>
          </article>
        )}
      </div>
    </section>
  )
}
