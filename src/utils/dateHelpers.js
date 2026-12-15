const MONTH_MAP = {
    JAN: '01', JANUARY: '01',
    FEB: '02', FEBRUARY: '02',
    MAR: '03', MARCH: '03',
    APR: '04', APRIL: '04',
    MAY: '05',
    JUN: '06', JUNE: '06',
    JUL: '07', JULY: '07',
    AUG: '08', AUGUST: '08',
    SEP: '09', SEPT: '09', SEPTEMBER: '09',
    OCT: '10', OCTOBER: '10',
    NOV: '11', NOVEMBER: '11',
    DEC: '12', DECEMBER: '12'
};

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
    const s = String(dateStr).trim();

    // Already DD-MM-YYYY or DD/MM/YYYY -> 15-12-2026
    const dmy = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmy) {
        return `${String(dmy[1]).padStart(2, '0')}-${String(dmy[2]).padStart(2, '0')}-${dmy[3]}`;
    }

    // YYYY-MM-DD or YYYY/MM/DD -> 15-12-2026
    const ymd = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (ymd) {
        return `${String(ymd[3]).padStart(2, '0')}-${String(ymd[2]).padStart(2, '0')}-${ymd[1]}`;
    }

    // MMM DD, YYYY (e.g. "DEC 15, 2026" or "Dec 15 2026") -> 15-12-2026
    const mdyText = s.match(/^([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/);
    if (mdyText) {
        const mm = MONTH_MAP[mdyText[1].toUpperCase()];
        if (mm) {
            return `${String(mdyText[2]).padStart(2, '0')}-${mm}-${mdyText[3]}`;
        }
    }

    // DD MMM YYYY (e.g. "15 DEC 2026") -> 15-12-2026
    const dmyText = s.match(/^(\d{1,2})\s+([A-Za-z]+)\.?,?\s+(\d{4})$/);
    if (dmyText) {
        const mm = MONTH_MAP[dmyText[2].toUpperCase()];
        if (mm) {
            return `${String(dmyText[1]).padStart(2, '0')}-${mm}-${dmyText[3]}`;
        }
    }

    return s;
}

export function parseDateTimestamp(dateStr) {
    if (!dateStr) return 0;
    const s = String(dateStr).trim();
    const dmy = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmy) return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1])).getTime();
    const ymd = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (ymd) return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3])).getTime();
    const t = Date.parse(s);
    return isNaN(t) ? 0 : t;
}

export function getArticleYear(article) {
    if (article?.year) return String(article.year);
    if (!article?.date) return '';
    const s = String(article.date).trim();
    const dmy = s.match(/^\d{1,2}[-/]\d{1,2}[-/](\d{4})$/);
    if (dmy) return dmy[1];
    const ymd = s.match(/^(\d{4})[-/]\d{1,2}[-/]\d{1,2}$/);
    if (ymd) return ymd[1];
    const tailYear = s.match(/(\d{4})$/);
    if (tailYear) return tailYear[1];
    return '';
}