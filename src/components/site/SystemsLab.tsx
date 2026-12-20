import { systems } from '@/content/blueprint'

export function SystemsLab() {
  return (
    <div className="lab">
      {systems.map((s, i) => (
        <article key={s.id} className={`lab-card reveal${s.wide ? ' wide' : ''}`}>
          <div className="lab-top">
            <span className="lab-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="lab-tag">{s.tag}</span>
          </div>
          {s.video ? (
            <div className="lab-video">
              <iframe src={s.video} title={`${s.title} demo`} loading="lazy" allow="autoplay; fullscreen" allowFullScreen />
            </div>
          ) : null}
          <h3>{s.title}</h3>
          <p className="lab-pitch">{s.pitch}</p>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="lab-foot">
            <div className="lab-flow" aria-label={s.flow.join(' to ')}>
              {s.flow.map((step, j) => (
                <span key={step} style={{ animationDelay: `${j * 0.35}s` }}>
                  {step}
                </span>
              ))}
            </div>
            {s.metric && (
              <div className="lab-metric">
                <b className="grad">{s.metric.value}</b>
                <small>{s.metric.label}</small>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
