import { formatDateDDMMYYYY } from '../utils/dateHelpers';

// fixed site header & navigation
export default function Header({
    view,
    activeArticle,
    category,
    setCategory,
    filteredCount,
    searchQuery,
    setSearchQuery,
    searchInputRef,
    darkMode,
    setDarkMode,
    showChristmasUI,
    christmasEnabled,
    setChristmasEnabled,
    readingProgress,
    isLocal,
    navigateTo,
    resetForm,
    handleCopyLink,
    startEditArticle,
    handleDeleteArticle
}) {
    return (
        <header className="site-header">
            <div className="container">
                <div className="header-top-row">
                    <h1 className="site-title" onClick={() => navigateTo('feed')}>
                        CRESCENDO
                    </h1>
                    <div className="header-controls">
                        {/* christmas deco toggle button */}
                        {showChristmasUI && (
                            <button
                                type="button"
                                className={`christmas-toggle ${christmasEnabled ? 'is-on' : 'is-off'}`}
                                onClick={() => setChristmasEnabled(v => !v)}
                                aria-label="Toggle Christmas decorations"
                                title={christmasEnabled ? 'Hide Christmas decorations' : 'Show Christmas decorations'}
                            >
                                ❄
                            </button>
                        )}
                        {/* dark mode toggle button */}
                        <button
                            type="button"
                            className={`theme-toggle ${darkMode ? 'is-dark' : 'is-light'}`}
                            onClick={() => setDarkMode(d => !d)}
                            aria-label="Toggle dark mode"
                            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="toggle-knob">
                                {darkMode ? (
                                    <svg viewBox="0 0 24 24" className="toggle-icon" aria-hidden="true">
                                        <circle cx="12" cy="12" r="5" fill="currentColor" />
                                        <ellipse cx="12" cy="12" rx="10" ry="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" transform="rotate(-22 12 12)" />
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" className="toggle-icon" aria-hidden="true">
                                        <path
                                            d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.5 1.3 2.4h5c.1-.9.6-1.8 1.3-2.4A6 6 0 0 0 12 3Z"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                            </span>
                        </button>
                    </div>
                </div>
                <p className="site-tagline">Audi - Senti - Scribe</p>

                <nav className="site-nav">
                    <button
                        className={`nav-btn ${view === 'feed' ? 'active' : ''}`}
                        onClick={() => navigateTo('feed')}
                    >
                        JOURNAL
                    </button>
                    <button
                        className={`nav-btn ${view === 'archive' ? 'active' : ''}`}
                        onClick={() => navigateTo('archive')}
                    >
                        ARCHIVE
                    </button>
                    <div className="nav-search-wrap">
                        <input
                            ref={searchInputRef}
                            type="search"
                            className="nav-search-input"
                            placeholder="SEARCH..."
                            value={searchQuery}
                            onChange={e => {
                                setSearchQuery(e.target.value);
                                if (view === 'article' || view === 'publish') navigateTo('feed');
                            }}
                            aria-label="Search articles"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                className="nav-search-clear"
                                onClick={() => setSearchQuery('')}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>
                    {isLocal && (
                        <button
                            className={`nav-btn nav-btn-accent ${view === 'publish' ? 'active' : ''}`}
                            onClick={() => {
                                resetForm();
                                navigateTo('publish');
                            }}
                        >
                            + PUBLISH
                        </button>
                    )}
                </nav>

                {/* category filter chips for feed view */}
                {view === 'feed' && (
                    <div className="filter-bar">
                        <div className="filter-group">
                            {['ALL', 'REVIEW', 'EDITORIAL', 'BIOGRAPHY'].map(cat => (
                                <button
                                    key={cat}
                                    className={`filter-chip ${category === cat ? 'active' : ''}`}
                                    onClick={() => setCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <span className="post-count">{filteredCount} ENTRIES</span>
                    </div>
                )}

                {/* sticky article topbar & reading progress */}
                {view === 'article' && activeArticle && (
                    <div className="article-sticky-head">
                        <div className="article-topbar">
                            <button className="back-btn" onClick={() => navigateTo('feed', true)}>
                                ← BACK TO JOURNAL
                            </button>
                            <div className="article-actions">
                                <button
                                    type="button"
                                    className="mini-btn"
                                    onClick={() => handleCopyLink(activeArticle)}
                                >
                                    COPY LINK
                                </button>
                                {isLocal && (
                                    <>
                                        <button
                                            type="button"
                                            className="mini-btn"
                                            onClick={() => startEditArticle(activeArticle)}
                                        >
                                            EDIT
                                        </button>
                                        <button
                                            type="button"
                                            className="mini-btn"
                                            onClick={() => handleDeleteArticle(activeArticle)}
                                        >
                                            DELETE
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="post-meta article-meta-row">
                            {formatDateDDMMYYYY(activeArticle.date)} / {activeArticle.category} / {activeArticle.readTime}
                        </div>
                        <div className="reading-progress-track" aria-hidden="true">
                            <div className="reading-progress-fill" style={{ width: `${readingProgress}%` }} />
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}