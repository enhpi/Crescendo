import { useEffect, useRef, useState } from 'react';
import './index.css';
import {
    ChristmasSnow,
    HeaderStars,
    SantaSleigh,
    isChristmasSeason
} from './components/ChristmasDeco';
import AudioPlayer from './components/AudioPlayer';
import Header from './components/Header';
import Footer from './components/Footer';
import FeedView from './views/FeedView';
import ArticleView from './views/ArticleView';
import ArchiveView from './views/ArchiveView';
import PublishView from './views/PublishView';
import { getArticleYear, parseDateTimestamp } from './utils/dateHelpers';
import { commitArticlesToGitHub } from './utils/githubApi';

const IS_LOCAL = import.meta.env.DEV;
const DRAFT_KEY = 'crescendo_draft_v1';
const TOKEN_KEY = 'crescendo_github_pat';

function parseHashRoute(canPublish) {
    const hash = window.location.hash || '';
    const articleMatch = hash.match(/^#\/article\/(.+)$/);
    if (articleMatch) {
        return { view: 'article', activeId: decodeURIComponent(articleMatch[1]) };
    }
    if (hash === '#/archive') return { view: 'archive', activeId: null };
    if (hash === '#/publish' && canPublish) return { view: 'publish', activeId: null };
    return { view: 'feed', activeId: null };
}

export default function App() {
    const [githubToken, setGithubToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
    const canEdit = IS_LOCAL || Boolean(githubToken.trim());

    const initialRoute = parseHashRoute(true);
    const [articles, setArticles] = useState([]);
    const [view, setView] = useState(initialRoute.view);
    const [category, setCategory] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeId, setActiveId] = useState(initialRoute.activeId);
    const [status, setStatus] = useState('');
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('crescendo_theme') === 'dark');
    const [christmasEnabled, setChristmasEnabled] = useState(() => localStorage.getItem('crescendo_christmas') !== 'off');
    const showChristmasUI = isChristmasSeason();
    const showChristmasDeco = showChristmasUI && christmasEnabled;
    const [readingProgress, setReadingProgress] = useState(0);

    const [archiveSort, setArchiveSort] = useState('DATE_DESC');
    const [archiveYear, setArchiveYear] = useState('ALL');
    const [archiveCategory, setArchiveCategory] = useState('ALL');

    const [editingId, setEditingId] = useState(null);
    const [title, setTitle] = useState('');
    const [pubCategory, setPubCategory] = useState('REVIEW');
    const [excerpt, setExcerpt] = useState('');
    const [body, setBody] = useState('');

    const [artist, setArtist] = useState('');
    const [release, setRelease] = useState('');
    const [label, setLabel] = useState('');
    const [year, setYear] = useState('');
    const [score, setScore] = useState('');
    const [productType, setProductType] = useState('Single');
    const [disc1Tracks, setDisc1Tracks] = useState([{ title: '', length: '' }]);
    const [disc2Tracks, setDisc2Tracks] = useState([{ title: '', length: '' }]);

    const [quote, setQuote] = useState('');
    const [since, setSince] = useState('');
    const [personnel, setPersonnel] = useState(['']);
    const [essentialTracks, setEssentialTracks] = useState([{ title: '', length: '' }]);

    const scrollRegionRef = useRef(null);
    const searchInputRef = useRef(null);
    const savedScrollRef = useRef(0);
    const restoreScrollRef = useRef(false);

    function saveGithubToken(val) {
        const trimmed = val.trim();
        setGithubToken(trimmed);
        if (trimmed) {
            localStorage.setItem(TOKEN_KEY, trimmed);
            setStatus('GitHub token saved to this browser.');
        } else {
            localStorage.removeItem(TOKEN_KEY);
            setStatus('GitHub token cleared.');
        }
    }

    const updateHash = (nextView, nextId = null) => {
        let nextHash = '#/';
        if (nextView === 'article' && nextId) {
            nextHash = `#/article/${encodeURIComponent(nextId)}`;
        } else if (nextView === 'archive') {
            nextHash = '#/archive';
        } else if (nextView === 'publish') {
            nextHash = '#/publish';
        }
        if (window.location.hash !== nextHash) {
            window.location.hash = nextHash;
        }
    };

    const openArticle = id => {
        if ((view === 'feed' || view === 'archive') && scrollRegionRef.current) {
            savedScrollRef.current = scrollRegionRef.current.scrollTop;
        }
        setActiveId(id);
        setView('article');
        updateHash('article', id);
        if (scrollRegionRef.current) {
            scrollRegionRef.current.scrollTop = 0;
        }
    };

    const navigateTo = (nextView, shouldRestoreScroll = false) => {
        restoreScrollRef.current = shouldRestoreScroll;
        if (nextView !== 'article') setActiveId(null);
        if (nextView !== 'publish') setEditingId(null);
        setView(nextView);
        updateHash(nextView);
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
        localStorage.setItem('crescendo_theme', darkMode ? 'dark' : 'light');
    }, [darkMode]);

    useEffect(() => {
        localStorage.setItem('crescendo_christmas', christmasEnabled ? 'on' : 'off');
    }, [christmasEnabled]);

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}articles.json?t=${Date.now()}`)
            .then(r => r.json())
            .then(data => setArticles(data))
            .catch(() => setStatus('Failed to load articles.json'));
    }, []);

    useEffect(() => {
        const onHashChange = () => {
            const route = parseHashRoute(true);
            setView(route.view);
            setActiveId(route.activeId);
        };
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    useEffect(() => {
        if (!scrollRegionRef.current) return;
        if (restoreScrollRef.current && (view === 'feed' || view === 'archive')) {
            scrollRegionRef.current.scrollTop = savedScrollRef.current;
            restoreScrollRef.current = false;
        } else if (view === 'article' || view === 'publish') {
            scrollRegionRef.current.scrollTop = 0;
        }
        setReadingProgress(0);
    }, [view, activeId]);

    useEffect(() => {
        const onKeyDown = e => {
            const tag = e.target?.tagName?.toLowerCase();
            const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

            if (e.key === '/' && !isTyping) {
                e.preventDefault();
                searchInputRef.current?.focus();
            } else if (e.key === 'Escape') {
                if (document.activeElement === searchInputRef.current) {
                    searchInputRef.current.blur();
                    if (searchQuery) setSearchQuery('');
                } else if (view === 'article') {
                    navigateTo('feed', true);
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [view, searchQuery]);

    const handleScroll = e => {
        const el = e.currentTarget;
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll <= 0) setReadingProgress(0);
        else setReadingProgress(Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)));
    };

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = a => {
        if (!q) return true;
        return [a.title, a.artist, a.release, a.excerpt, a.category]
            .filter(Boolean)
            .some(field => field.toLowerCase().includes(q));
    };

    const filtered = articles
        .filter(a => category === 'ALL' || a.category === category)
        .filter(matchesSearch);

    const archiveYears = Array.from(new Set(articles.map(getArticleYear).filter(Boolean)))
        .sort((a, b) => Number(b) - Number(a));

    const archiveFiltered = articles
        .filter(matchesSearch)
        .filter(a => archiveYear === 'ALL' || getArticleYear(a) === archiveYear)
        .filter(a => archiveCategory === 'ALL' || a.category === archiveCategory)
        .slice()
        .sort((a, b) => {
            if (archiveSort === 'DATE_ASC') return parseDateTimestamp(a.date) - parseDateTimestamp(b.date);
            if (archiveSort === 'TITLE_ASC') return (a.title || '').localeCompare(b.title || '');
            return parseDateTimestamp(b.date) - parseDateTimestamp(a.date);
        });

    const activeArticle = articles.find(a => a.id === activeId);

    const relatedArticles = activeArticle
        ? articles
            .filter(a => a.id !== activeArticle.id)
            .filter(
                a =>
                    a.category === activeArticle.category ||
                    (activeArticle.artist && a.artist && a.artist.toLowerCase() === activeArticle.artist.toLowerCase())
            )
            .slice(0, 3)
        : [];

    function updateTrackList(setter, idx, field, value) {
        setter(prev => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
    }

    function addTrackRow(setter) {
        setter(prev => [...prev, { title: '', length: '' }]);
    }

    function removeTrackRow(setter, idx) {
        setter(prev => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
    }

    function updatePersonnelRow(idx, value) {
        setPersonnel(prev => prev.map((item, i) => (i === idx ? value : item)));
    }

    function addPersonnelRow() {
        setPersonnel(prev => [...prev, '']);
    }

    function removePersonnelRow(idx) {
        setPersonnel(prev => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
    }

    function resetForm() {
        setEditingId(null);
        setTitle('');
        setPubCategory('REVIEW');
        setExcerpt('');
        setBody('');
        setArtist('');
        setRelease('');
        setLabel('');
        setYear('');
        setScore('');
        setProductType('Single');
        setDisc1Tracks([{ title: '', length: '' }]);
        setDisc2Tracks([{ title: '', length: '' }]);
        setQuote('');
        setSince('');
        setPersonnel(['']);
        setEssentialTracks([{ title: '', length: '' }]);
    }

    function saveDraft() {
        const draft = {
            editingId, title, pubCategory, excerpt, body,
            artist, release, label, year, score, productType,
            disc1Tracks, disc2Tracks, quote, since, personnel, essentialTracks
        };
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        setStatus('Draft saved locally.');
    }

    function loadDraft() {
        try {
            const raw = localStorage.getItem(DRAFT_KEY);
            if (!raw) {
                setStatus('No saved draft found.');
                return;
            }
            const d = JSON.parse(raw);
            setEditingId(d.editingId || null);
            setTitle(d.title || '');
            setPubCategory(d.pubCategory || 'REVIEW');
            setExcerpt(d.excerpt || '');
            setBody(d.body || '');
            setArtist(d.artist || '');
            setRelease(d.release || '');
            setLabel(d.label || '');
            setYear(d.year || '');
            setScore(d.score || '');
            setProductType(d.productType || 'Single');
            setDisc1Tracks(d.disc1Tracks?.length ? d.disc1Tracks : [{ title: '', length: '' }]);
            setDisc2Tracks(d.disc2Tracks?.length ? d.disc2Tracks : [{ title: '', length: '' }]);
            setQuote(d.quote || '');
            setSince(d.since || '');
            if (Array.isArray(d.personnel)) {
                setPersonnel(d.personnel.length ? d.personnel : ['']);
            } else if (typeof d.personnel === 'string' && d.personnel.trim()) {
                setPersonnel(d.personnel.split(',').map(s => s.trim()).filter(Boolean));
            } else {
                setPersonnel(['']);
            }
            setEssentialTracks(d.essentialTracks?.length ? d.essentialTracks : [{ title: '', length: '' }]);
            setStatus('Draft loaded.');
        } catch {
            setStatus('Failed to load draft.');
        }
    }

    function startEditArticle(article) {
        if (!canEdit || !article) return;
        setEditingId(article.id);
        setTitle(article.title || '');
        setPubCategory(article.category || 'REVIEW');
        setExcerpt(article.excerpt || '');
        setBody(Array.isArray(article.body) ? article.body.join('\n\n') : '');
        setArtist(article.artist || '');
        setRelease(article.release || '');
        setLabel(article.label || '');
        setYear(article.year || '');
        setScore(article.score || '');
        setProductType(article.productType || 'Single');
        const d1 = article.discs?.[0]?.tracks;
        const d2 = article.discs?.[1]?.tracks;
        setDisc1Tracks(d1?.length ? d1 : [{ title: '', length: '' }]);
        setDisc2Tracks(d2?.length ? d2 : [{ title: '', length: '' }]);
        setQuote(article.quote || '');
        setSince(article.since || '');
        if (Array.isArray(article.personnel)) {
            setPersonnel(article.personnel.length ? article.personnel : ['']);
        } else if (typeof article.personnel === 'string' && article.personnel.trim()) {
            setPersonnel(article.personnel.split(',').map(s => s.trim()).filter(Boolean));
        } else {
            setPersonnel(['']);
        }
        setEssentialTracks(article.essentialTracks?.length ? article.essentialTracks : [{ title: '', length: '' }]);
        setView('publish');
        updateHash('publish');
        setStatus(`Editing "${article.title}"`);
    }

    async function handleDeleteArticle(article) {
        if (!canEdit || !article) return;
        if (!window.confirm(`Delete "${article.title}"?`)) return;
        setStatus('Deleting...');
        try {
            if (IS_LOCAL) {
                const res = await fetch(`/api/articles/${encodeURIComponent(article.id)}`, { method: 'DELETE' });
                const data = await res.json();
                if (!data.ok) throw new Error(data.error || 'Delete failed');
                setArticles(data.articles);
                setStatus('Article deleted.');
            } else {
                const nextArticles = articles.filter(a => a.id !== article.id);
                await commitArticlesToGitHub(
                    nextArticles,
                    githubToken,
                    `chore: delete article (${article.title})`
                );
                setArticles(nextArticles);
                setStatus('Deleted and committed to GitHub. Site will rebuild shortly.');
            }
            navigateTo('feed');
        } catch (err) {
            setStatus(`Error: ${err.message}`);
        }
    }

    async function handleCopyLink(article) {
        if (!article) return;
        const url = `${window.location.origin}${window.location.pathname}#/article/${encodeURIComponent(article.id)}`;
        try {
            await navigator.clipboard.writeText(url);
            setStatus('Article link copied.');
        } catch {
            setStatus(url);
        }
    }

    async function handlePublish(e) {
        e.preventDefault();
        if (!IS_LOCAL && !githubToken.trim()) {
            setStatus('Please paste your GitHub Personal Access Token above before publishing.');
            return;
        }
        setStatus(editingId ? 'Updating...' : 'Saving...');

        const existing = editingId ? articles.find(a => a.id === editingId) : null;
        const now = new Date();
        const today = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        const baseArticle = {
            id: existing ? existing.id : `${slug}-${Date.now()}`,
            title: title.trim(),
            date: existing ? existing.date : today,
            category: pubCategory,
            readTime: `${Math.max(1, Math.ceil(body.split(/\s+/).length / 200))} MIN READ`,
            excerpt: excerpt.trim(),
            body: body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
        };

        let newArticle = baseArticle;
        if (pubCategory === 'REVIEW') {
            const cleanD1 = disc1Tracks.filter(t => t.title.trim());
            const cleanD2 = disc2Tracks.filter(t => t.title.trim());
            const discs =
                productType === 'Double Album'
                    ? [
                        { name: `${release.trim() || 'Release'} — Disc 1`, tracks: cleanD1 },
                        { name: `${release.trim() || 'Release'} — Disc 2`, tracks: cleanD2 }
                    ]
                    : [{ name: release.trim() || 'Tracklist', tracks: cleanD1 }];
            newArticle = {
                ...baseArticle,
                artist: artist.trim(),
                release: release.trim(),
                label: label.trim() || 'Independent',
                year: year.trim() || String(now.getFullYear()),
                score: score.trim() || null,
                productType,
                discs
            };
        } else if (pubCategory === 'EDITORIAL') {
            newArticle = {
                ...baseArticle,
                quote: quote.trim(),
                essentialTracks: essentialTracks.filter(t => t.title.trim())
            };
        } else if (pubCategory === 'BIOGRAPHY') {
            const cleanPersonnel = personnel.map(p => p.trim()).filter(Boolean).join(', ');
            newArticle = {
                ...baseArticle,
                artist: artist.trim(),
                since: since.trim(),
                personnel: cleanPersonnel,
                essentialTracks: essentialTracks.filter(t => t.title.trim())
            };
        }

        try {
            if (IS_LOCAL) {
                const endpoint = editingId ? `/api/articles/${encodeURIComponent(editingId)}` : '/api/articles';
                const res = await fetch(endpoint, {
                    method: editingId ? 'PUT' : 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newArticle)
                });
                const data = await res.json();
                if (!data.ok) throw new Error(data.error);
                setArticles(data.articles);
                setStatus(editingId ? 'Article updated.' : 'Saved and published.');
            } else {
                const nextArticles = editingId
                    ? articles.map(a => (a.id === editingId ? newArticle : a))
                    : [newArticle, ...articles];
                await commitArticlesToGitHub(
                    nextArticles,
                    githubToken,
                    editingId
                        ? `chore: update article (${newArticle.title})`
                        : `chore: publish article (${newArticle.title})`
                );
                setArticles(nextArticles);
                setStatus(
                    editingId
                        ? 'Updated and committed to GitHub. Site will rebuild shortly.'
                        : 'Published and committed to GitHub. Site will rebuild shortly.'
                );
            }
            localStorage.removeItem(DRAFT_KEY);
            resetForm();
            navigateTo('feed');
        } catch (err) {
            setStatus(`Error: ${err.message}`);
        }
    }

    return (
        <div className="app">
            {showChristmasDeco && <HeaderStars />}
            {showChristmasDeco && <ChristmasSnow />}
            {showChristmasDeco && <SantaSleigh />}

            <div className="deezer-bar">
                <div className="container">
                    <AudioPlayer />
                </div>
            </div>

            <Header
                view={view}
                activeArticle={activeArticle}
                category={category}
                setCategory={setCategory}
                filteredCount={filtered.length}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                searchInputRef={searchInputRef}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                showChristmasUI={showChristmasUI}
                christmasEnabled={christmasEnabled}
                setChristmasEnabled={setChristmasEnabled}
                readingProgress={readingProgress}
                isLocal={canEdit}
                navigateTo={navigateTo}
                resetForm={resetForm}
                handleCopyLink={handleCopyLink}
                startEditArticle={startEditArticle}
                handleDeleteArticle={handleDeleteArticle}
            />

            <div className="scroll-region" ref={scrollRegionRef} onScroll={handleScroll}>
                <main className="container">
                    {status && <div className="status-banner">{status}</div>}

                    {view === 'feed' && (
                        <FeedView
                            filtered={filtered}
                            searchQuery={searchQuery}
                            isLocal={canEdit}
                            openArticle={openArticle}
                            startEditArticle={startEditArticle}
                            handleDeleteArticle={handleDeleteArticle}
                        />
                    )}

                    {view === 'article' && activeArticle && (
                        <ArticleView
                            article={activeArticle}
                            relatedArticles={relatedArticles}
                            openArticle={openArticle}
                        />
                    )}

                    {view === 'archive' && (
                        <ArchiveView
                            archiveSort={archiveSort}
                            setArchiveSort={setArchiveSort}
                            archiveYear={archiveYear}
                            setArchiveYear={setArchiveYear}
                            archiveCategory={archiveCategory}
                            setArchiveCategory={setArchiveCategory}
                            archiveYears={archiveYears}
                            archiveFiltered={archiveFiltered}
                            openArticle={openArticle}
                        />
                    )}

                    {view === 'publish' && (
                        <PublishView
                            isLocal={IS_LOCAL}
                            githubToken={githubToken}
                            saveGithubToken={saveGithubToken}
                            editingId={editingId}
                            title={title} setTitle={setTitle}
                            pubCategory={pubCategory} setPubCategory={setPubCategory}
                            artist={artist} setArtist={setArtist}
                            release={release} setRelease={setRelease}
                            label={label} setLabel={setLabel}
                            year={year} setYear={setYear}
                            productType={productType} setProductType={setProductType}
                            score={score} setScore={setScore}
                            disc1Tracks={disc1Tracks} setDisc1Tracks={setDisc1Tracks}
                            disc2Tracks={disc2Tracks} setDisc2Tracks={setDisc2Tracks}
                            quote={quote} setQuote={setQuote}
                            since={since} setSince={setSince}
                            personnel={personnel}
                            updatePersonnelRow={updatePersonnelRow}
                            addPersonnelRow={addPersonnelRow}
                            removePersonnelRow={removePersonnelRow}
                            essentialTracks={essentialTracks} setEssentialTracks={setEssentialTracks}
                            excerpt={excerpt} setExcerpt={setExcerpt}
                            body={body} setBody={setBody}
                            updateTrackList={updateTrackList}
                            addTrackRow={addTrackRow}
                            removeTrackRow={removeTrackRow}
                            handlePublish={handlePublish}
                            saveDraft={saveDraft}
                            loadDraft={loadDraft}
                            resetForm={resetForm}
                            navigateTo={navigateTo}
                        />
                    )}
                </main>
            </div>

            <Footer showChristmasDeco={showChristmasDeco} />
        </div>
    );
}