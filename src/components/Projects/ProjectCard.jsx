import Icon from '../Icon'

// One sticky, stacking project card. Used by both Freelance projects and personal Projects.
export default function ProjectCard({ p, index, client = false }) {
  const label = p.live ? `Open ${p.title} live demo` : `${p.title} screenshot`
  const frame = (
    <>
      <div className="bar"><i></i><i></i><i></i></div>
      {p.image
        ? <img src={p.image} alt={p.imageAlt || p.title} loading="lazy" />
        : <div className="ph"><span>{p.title}</span></div>}
    </>
  )
  return (
    <article className="pcard" style={{ '--i': index }}>
      <div className="meta">
        <span className={`cat${client ? ' client' : ''}`}>{p.category}</span>
        <h3>{p.title}</h3>
        {p.client && <p className="pcard-sub">Client: {p.client}</p>}
        <p>{p.description}</p>
        {p.points?.length > 0 && <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
        {p.tech?.length > 0 && <ul className="tags">{p.tech.map((x) => <li key={x}>{x}</li>)}</ul>}
        <div className="row">
          {p.live && <a className="btn solid sm" href={p.live} target="_blank" rel="noopener noreferrer">Live demo <Icon name="arrow" /></a>}
          {p.github && <a className="btn sm" href={p.github} target="_blank" rel="noopener noreferrer"><Icon name="gh" fill />Source code</a>}
        </div>
      </div>
      {p.live
        ? <a className="frame" href={p.live} target="_blank" rel="noopener noreferrer" data-cursor aria-label={label}>{frame}</a>
        : <div className="frame">{frame}</div>}
    </article>
  )
}
