const wrap = { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '.08em' }

// Splits a heading into words that slide up when scrolled into view (see useSiteMotion).
export default function SplitHeading({ text, em, as: Tag = 'h2', className = 'h2' }) {
  const words = text.split(' ').filter(Boolean)
  const emWords = em ? em.split(' ').filter(Boolean) : []
  return (
    <Tag className={`${className} split`} data-split aria-label={[text, em].filter(Boolean).join(' ')}>
      {words.map((w, i) => (
        <span key={`w${i}`} aria-hidden="true">
          <span className="sw" style={wrap}><span style={{ display: 'inline-block' }}>{w}</span></span>{' '}
        </span>
      ))}
      {emWords.length > 0 && (
        <em aria-hidden="true">
          {emWords.map((w, i) => (
            <span key={`e${i}`}>
              <span className="sw" style={wrap}><span style={{ display: 'inline-block' }}>{w}</span></span>
              {i < emWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </em>
      )}
    </Tag>
  )
}
