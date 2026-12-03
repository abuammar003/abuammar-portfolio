import { marquee } from '../../data/site'

export default function Marquee() {
  const row = [0, 1, 2, 3]
  return (
    <div className="band" aria-hidden="true">
      <div className="track" id="track">
        {row.map((r) => marquee.map((t, i) => <span key={`${r}-${i}`} className={i % 2 ? 'o' : undefined}>{t}</span>))}
      </div>
    </div>
  )
}
