import TrackListDropdown from '../components/TrackListDropdown';
import { formatDateDDMMYYYY } from '../utils/dateHelpers';

// full article reader view
export default function ArticleView({ article, relatedArticles, openArticle }) {
  return (
    <article className="full-article">
      <h2 className="article-headline">{article.title}</h2>

      {article.category === 'REVIEW' && (
        <div className="metadata-grid">
          <div className="meta-cell">
            <span className="meta-label">ARTIST</span>
            <span className="meta-val">{article.artist}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">RELEASE ({article.productType})</span>
            <span className="meta-val">{article.release}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">LABEL / YEAR</span>
            <span className="meta-val">
              {article.label} ({article.year})
            </span>
          </div>
          {article.score && (
            <div className="meta-cell meta-cell-score">
              <span className="meta-label">SCORE</span>
              <span className="meta-val score-large">{article.score}</span>
            </div>
          )}
        </div>
      )}

      {article.category === 'EDITORIAL' && article.quote && (
        <blockquote className="editorial-quote">“{article.quote}”</blockquote>
      )}

      {article.category === 'BIOGRAPHY' && (
        <div className="metadata-grid">
          <div className="meta-cell">
            <span className="meta-label">ARTIST / BAND / ORG</span>
            <span className="meta-val">{article.artist}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">SINCE</span>
            <span className="meta-val">{article.since}</span>
          </div>
          <div className="meta-cell">
            <span className="meta-label">PERSONNEL</span>
            <span className="meta-val">{article.personnel}</span>
          </div>
        </div>
      )}

      <div className="prose">
        {article.body.map((p, i) => (
          <p key={i} className={i === 0 ? 'drop-cap' : ''}>
            {p}
          </p>
        ))}
      </div>

      {article.category === 'REVIEW' && article.discs?.length > 0 && (
        <div className="tracks-section">
          {article.discs.map((disc, i) => (
            <TrackListDropdown key={i} title={disc.name} tracks={disc.tracks} />
          ))}
        </div>
      )}

      {(article.category === 'EDITORIAL' || article.category === 'BIOGRAPHY') &&
        article.essentialTracks?.length > 0 && (
          <div className="tracks-box">
            <div className="tracks-title">ESSENTIAL TRACKS</div>
            <ul className="essential-list">
              {article.essentialTracks.map((t, i) => (
                <li key={i} className="dropdown-item">
                  <span>{t.title}</span>
                  <span className="track-len">{t.length}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      {relatedArticles.length > 0 && (
        <section className="related-section">
          <div className="related-heading">RELATED READS</div>
          <div className="related-grid">
            {relatedArticles.map(item => (
              <button
                key={item.id}
                type="button"
                className="related-card"
                onClick={() => openArticle(item.id)}
              >
                <span className="related-meta">
                  {item.category} / {formatDateDDMMYYYY(item.date)}
                </span>
                <span className="related-title">{item.title}</span>
                {item.score && <span className="related-score">{item.score}</span>}
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
