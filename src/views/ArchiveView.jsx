import { formatDateDDMMYYYY } from '../utils/dateHelpers';

// archive table view
export default function ArchiveView({
  archiveSort,
  setArchiveSort,
  archiveYear,
  setArchiveYear,
  archiveCategory,
  setArchiveCategory,
  archiveYears,
  archiveFiltered,
  openArticle
}) {
  return (
    <section>
      <h2 className="section-heading">ARCHIVE</h2>
      <div className="archive-controls">
        <label className="archive-control">
          <span>SORT</span>
          <select value={archiveSort} onChange={e => setArchiveSort(e.target.value)}>
            <option value="DATE_DESC">NEWEST FIRST</option>
            <option value="DATE_ASC">OLDEST FIRST</option>
            <option value="TITLE_ASC">TITLE: A → Z</option>
          </select>
        </label>
        <label className="archive-control">
          <span>YEAR</span>
          <select value={archiveYear} onChange={e => setArchiveYear(e.target.value)}>
            <option value="ALL">ALL YEARS</option>
            {archiveYears.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </label>
        <label className="archive-control">
          <span>CATEGORY</span>
          <select value={archiveCategory} onChange={e => setArchiveCategory(e.target.value)}>
            <option value="ALL">ALL CATEGORIES</option>
            <option value="REVIEW">REVIEW</option>
            <option value="EDITORIAL">EDITORIAL</option>
            <option value="BIOGRAPHY">BIOGRAPHY</option>
          </select>
        </label>
      </div>
      {archiveFiltered.length === 0 ? (
        <div className="empty-state">No entries match the current filters.</div>
      ) : (
        archiveFiltered.map(a => (
          <div key={a.id} className="archive-row">
            <span className="archive-date">{formatDateDDMMYYYY(a.date)}</span>
            <span className="archive-title" onClick={() => openArticle(a.id)}>
              {a.title}
            </span>
            <span className="archive-cat">{a.category}</span>
            <span className="archive-score">{a.score || '—'}</span>
          </div>
        ))
      )}
    </section>
  );
}
