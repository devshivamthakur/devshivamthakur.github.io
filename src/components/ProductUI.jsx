// Live-HTML product mocks. These show the AI News Aggregator's own work:
// a feed of ingested stories, an open article with its LLM summary and topics,
// and the personalized email digest it produces.

const FEED = [
  { icon: '🤖', title: 'A new reasoning model lands in production', sub: 'TechCrunch · 18 min ago', chip: 'Models', kind: 'good' },
  { icon: '🧠', title: 'How retrieval reshaped enterprise search', sub: 'Towards Data Science · 2h ago', chip: 'Research', kind: 'good' },
  { icon: '🎬', title: 'AI safety panel publishes new guidance', sub: 'YouTube · Verge AI · yesterday', chip: 'Policy', kind: 'warn' },
  { icon: '📊', title: 'Benchmarking agents on real workflows', sub: 'arXiv · 3 days ago', chip: 'Research', kind: 'good' }
];

export function ProductWindow({ compact = false }) {
  return (
    <div className="pwin" aria-hidden="true">
      <div className="pwin__bar">
        <span className="pwin__dots"><i /><i /><i /></span>
        <span>AI News Aggregator · Today's feed</span>
      </div>
      <div className="pwin__body">
        <div className="pwin__side">
          <span className="is-on"><i />Today</span>
          <span><i />All stories</span>
          <span><i />Topics</span>
          <span><i />Email digests</span>
          <span><i />Sources</span>
          <small>Workspace</small>
          <span><i />Saved for digest</span>
          {!compact && <span><i />Subscriptions</span>}
        </div>
        <div className="pwin__main">
          <div className="pwin__head"><h4>Today's stories</h4><span className="pwin__btn">Sync now</span></div>
          <div className="pwin__tabs"><span className="is-on">All 18</span><span>Unread 6</span><span>In digest 4</span></div>
          <div className="pwin__rows">
            {FEED.map((r) => (
              <div className="pwin__row" key={r.title}>
                <span className="pwin__thumb">{r.icon}</span>
                <span><b>{r.title}</b><small>{r.sub}</small></span>
                <span className={`pwin__chip ${r.kind === 'warn' ? 'pwin__chip--warn' : 'pwin__chip--good'}`}>{r.chip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResultCard() {
  return (
    <div className="pnote" aria-hidden="true">
      <div className="pnote__row"><h5>Daily digest · Ready</h5><span>08:00 IST</span></div>
      <div className="pnote__line"><i>✓</i><span><b>18 stories</b> summarized from 9 sources</span></div>
      <div className="pnote__line"><i>✓</i><span>Matched to your <b>3 topics</b></span></div>
      <div className="pnote__line"><i>✓</i><span>YouTube transcript included as <b>source</b></span></div>
    </div>
  );
}

export function AppFrame() {
  return (
    <div className="app ui" role="img" aria-label="AI News Aggregator story feed beside an open article with its AI summary, topic tags and an add-to-digest action">
      <div className="app__pane app__pane--list">
        <ProductWindow compact />
      </div>
      <div className="app__pane app__pane--open">
        <div className="app__article">
          <div className="app__article-top">
            <span className="app__source">TechCrunch · 18 min ago</span>
            <span className="app__tag is-on">Models</span>
          </div>
          <h4>A new reasoning model lands in production</h4>
          <div className="app__summary">
            <div className="app__score-top"><strong>AI summary</strong><span>3 bullets</span></div>
            <ul>
              <li>The model is available through the standard API at a lower price.</li>
              <li>Benchmarks show stronger multi-step reasoning on coding tasks.</li>
              <li>Teams can pin a version for reproducible production runs.</li>
            </ul>
            <div className="app__tags"><span>Reasoning</span><span>API</span><span>Benchmarks</span></div>
          </div>
          <div className="app__meta">From <b>RSS feed</b> · Categorized by the LLM</div>
          <div className="app__compose"><span>Add to your 08:00 digest…</span><b>Add</b></div>
        </div>
      </div>
    </div>
  );
}

export function FxCard({ title, value, note, bars, barLabel = 'Activity' }) {
  return (
    <div className="fx-card" aria-hidden="true">
      <div className="fx-card__row"><b>{title}</b><em>{value}</em></div>
      {bars ? (
        <>
          {bars.slice(0, 4).map((b) => (
            <div className="fx-card__bar" key={b.label}><i style={{ width: b.w }} /></div>
          ))}
          <div className="fx-card__row"><span>{barLabel}</span><span>{note}</span></div>
        </>
      ) : (
        <div className="fx-card__row"><span>{note}</span><span>→</span></div>
      )}
    </div>
  );
}
