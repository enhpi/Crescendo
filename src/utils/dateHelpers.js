// time & date helpers
export function parseDurationToSeconds(str) {
  if (!str) return 0;
  const parts = String(str).trim().split(':').map(Number);
  if (parts.some(isNaN)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

export function formatTotalDuration(tracks) {
  const totalSec = (tracks || []).reduce((sum, t) => sum + parseDurationToSeconds(t.length), 0);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function formatSeconds(sec) {
  if (!isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatDateDDMMYYYY(dateStr) {
  if (!dateStr) return '';
  const match = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) return `${match[3]}-${match[2]}-${match[1]}`;
  return dateStr;
}

export function parseDateTimestamp(dateStr) {
  if (!dateStr) return 0;
  const s = String(dateStr).trim();
  const dmy = s.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (dmy) return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1])).getTime();
  const ymd = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymd) return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3])).getTime();
  const t = Date.parse(s);
  return isNaN(t) ? 0 : t;
}

export function getArticleYear(article) {
  if (article?.year) return String(article.year);
  if (!article?.date) return '';
  const s = String(article.date).trim();
  const dmy = s.match(/^\d{2}-\d{2}-(\d{4})$/);
  if (dmy) return dmy[1];
  const ymd = s.match(/^(\d{4})-\d{2}-\d{2}$/);
  if (ymd) return ymd[1];
  return '';
}
