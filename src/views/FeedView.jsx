import { formatDateDDMMYYYY } from '../utils/dateHelpers';

// journal feed view
export default function FeedView({
  filtered,
  searchQuery,
  isLocal,
  openArticle,
  startEditArticle,
  handleDeleteArticle
}) {
  if (filtered.length === 0) {
    return <div className="empty-state">No entries match "{searchQuery}".</div>;
  }

  return (
    <>
      {filtered.map(a => (
        <article key={a.id} className="post-card">
          <div className="post-meta">
            {formatDateDDMMYYYY(a.date)} / {a.category} / {a.readTime}
          </div>
          <div className="post-card-head">
            <div>
              <h2 className="post-title" onClick={() => openArticle(a.id)}>
                {a.title}
              </h2>
              {a.category === 'REVIEW' && (
                <div className="post-subject">
                  {a.artist} — <em>{a.release}</em> ({a.productType})
                </div>
              )}
              {a.category === 'BIOGRAPHY' && (
                <div className="post-subject">
                  {a.artist} — Since {a.since}
                </div>
              )}
            </div>
            {a.category === 'REVIEW' && a.score && (
              <div className="score-badge">{a.score}</div>
            )}
          </div>
          <p className="post-excerpt">{a.excerpt}</p>
          <div className="card-actions">
            <button className="read-more-btn" onClick={() => openArticle(a.id)}>
              READ ENTRY →
            </button>
            {isLocal && (
              <>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => startEditArticle(a)}
                >
                  EDIT
                </button>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => handleDeleteArticle(a)}
                >
                  DELETE
                </button>
              </>
            )}
          </div>
        </article>
      ))}
    </>
  );
}
