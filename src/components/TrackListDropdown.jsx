import { useState } from 'react';
import { formatTotalDuration } from '../utils/dateHelpers';

// review tracklist dropdown
export default function TrackListDropdown({ title, tracks }) {
  const [open, setOpen] = useState(false);
  const total = formatTotalDuration(tracks);

  return (
    <div className="dropdown-wrap">
      <button
        type="button"
        className="dropdown-trigger"
        onClick={() => setOpen(o => !o)}
      >
        <span>{open ? '▾' : '▸'} {title}</span>
        <span className="dropdown-total">{total}</span>
      </button>
      {open && (
        <ul className="dropdown-list">
          {tracks.map((t, idx) => (
            <li key={idx} className="dropdown-item">
              <span className="track-left">
                <span className="track-num">{String(idx + 1).padStart(2, '0')}.</span>
                <span>{t.title}</span>
              </span>
              <span className="track-len">{t.length}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
