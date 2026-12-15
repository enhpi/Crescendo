import { useState } from 'react';

export default function PublishView({
    isLocal,
    githubToken,
    saveGithubToken,
    editingId,
    title, setTitle,
    pubCategory, setPubCategory,
    artist, setArtist,
    release, setRelease,
    label, setLabel,
    year, setYear,
    productType, setProductType,
    score, setScore,
    disc1Tracks, setDisc1Tracks,
    disc2Tracks, setDisc2Tracks,
    quote, setQuote,
    since, setSince,
    personnel,
    updatePersonnelRow,
    addPersonnelRow,
    removePersonnelRow,
    essentialTracks, setEssentialTracks,
    excerpt, setExcerpt,
    body, setBody,
    updateTrackList,
    addTrackRow,
    removeTrackRow,
    handlePublish,
    saveDraft,
    loadDraft,
    resetForm,
    navigateTo
}) {
    const [tokenInput, setTokenInput] = useState(githubToken || '');

    return (
        <section>
            <h2 className="section-heading">
                {editingId ? 'EDIT ARTICLE' : 'PUBLISH NEW ARTICLE'}
            </h2>

            {!isLocal && (
                <div className="track-builder" style={{ marginBottom: '20px' }}>
                    <div className="track-builder-title">
                        GITHUB OWNER AUTHENTICATION {githubToken ? '(ACTIVE)' : '(REQUIRED FOR LIVE PUBLISHING)'}
                    </div>
                    <div className="track-input-row personnel-row">
                        <input
                            type="password"
                            placeholder="github_pat_..."
                            value={tokenInput}
                            onChange={e => setTokenInput(e.target.value)}
                        />
                        <button
                            type="button"
                            className="mini-btn"
                            onClick={() => saveGithubToken(tokenInput)}
                        >
                            {githubToken ? 'UPDATE' : 'SAVE'}
                        </button>
                    </div>
                </div>
            )}

            <form className="preview-form" onSubmit={handlePublish}>
                <div className="form-row">
                    <label>
                        <span>TITLE</span>
                        <input value={title} onChange={e => setTitle(e.target.value)} required />
                    </label>
                    <label>
                        <span>CATEGORY</span>
                        <select value={pubCategory} onChange={e => setPubCategory(e.target.value)}>
                            <option value="REVIEW">REVIEW</option>
                            <option value="EDITORIAL">EDITORIAL</option>
                            <option value="BIOGRAPHY">BIOGRAPHY</option>
                        </select>
                    </label>
                </div>

                {pubCategory === 'REVIEW' && (
                    <>
                        <div className="form-row">
                            <label>
                                <span>ARTIST</span>
                                <input value={artist} onChange={e => setArtist(e.target.value)} required />
                            </label>
                            <label>
                                <span>RELEASE</span>
                                <input value={release} onChange={e => setRelease(e.target.value)} required />
                            </label>
                        </div>
                        <div className="form-row">
                            <label>
                                <span>LABEL</span>
                                <input value={label} onChange={e => setLabel(e.target.value)} required />
                            </label>
                            <label>
                                <span>YEAR</span>
                                <input value={year} onChange={e => setYear(e.target.value)} required />
                            </label>
                        </div>
                        <div className="form-row">
                            <label>
                                <span>PRODUCT</span>
                                <select value={productType} onChange={e => setProductType(e.target.value)}>
                                    <option value="Single">Single</option>
                                    <option value="EP">EP</option>
                                    <option value="LP">LP</option>
                                    <option value="Double Album">Double Album</option>
                                </select>
                            </label>
                            <label>
                                <span>SCORE (optional)</span>
                                <input value={score} onChange={e => setScore(e.target.value)} placeholder="e.g. 8.5" />
                            </label>
                        </div>

                        <div className="track-builder">
                            <div className="track-builder-title">
                                {productType === 'Double Album' ? 'DISC 1 TRACKLIST' : 'TRACKLIST'}
                            </div>
                            {disc1Tracks.map((t, i) => (
                                <div key={i} className="track-input-row">
                                    <span className="track-num">{String(i + 1).padStart(2, '0')}.</span>
                                    <input
                                        placeholder="Track title"
                                        value={t.title}
                                        onChange={e => updateTrackList(setDisc1Tracks, i, 'title', e.target.value)}
                                    />
                                    <input
                                        placeholder="03:45"
                                        className="track-len-input"
                                        value={t.length}
                                        onChange={e => updateTrackList(setDisc1Tracks, i, 'length', e.target.value)}
                                    />
                                    <button type="button" className="mini-btn" onClick={() => removeTrackRow(setDisc1Tracks, i)}>
                                        ×
                                    </button>
                                </div>
                            ))}
                            <button type="button" className="mini-btn add-btn" onClick={() => addTrackRow(setDisc1Tracks)}>
                                + ADD TRACK
                            </button>
                        </div>

                        {productType === 'Double Album' && (
                            <div className="track-builder">
                                <div className="track-builder-title">DISC 2 TRACKLIST</div>
                                {disc2Tracks.map((t, i) => (
                                    <div key={i} className="track-input-row">
                                        <span className="track-num">{String(i + 1).padStart(2, '0')}.</span>
                                        <input
                                            placeholder="Track title"
                                            value={t.title}
                                            onChange={e => updateTrackList(setDisc2Tracks, i, 'title', e.target.value)}
                                        />
                                        <input
                                            placeholder="04:10"
                                            className="track-len-input"
                                            value={t.length}
                                            onChange={e => updateTrackList(setDisc2Tracks, i, 'length', e.target.value)}
                                        />
                                        <button type="button" className="mini-btn" onClick={() => removeTrackRow(setDisc2Tracks, i)}>
                                            ×
                                        </button>
                                    </div>
                                ))}
                                <button type="button" className="mini-btn add-btn" onClick={() => addTrackRow(setDisc2Tracks)}>
                                    + ADD TRACK
                                </button>
                            </div>
                        )}
                    </>
                )}

                {pubCategory === 'EDITORIAL' && (
                    <>
                        <label>
                            <span>QUOTE</span>
                            <input
                                value={quote}
                                onChange={e => setQuote(e.target.value)}
                                required
                            />
                        </label>
                        <div className="track-builder">
                            <div className="track-builder-title">ESSENTIAL TRACKS</div>
                            {essentialTracks.map((t, i) => (
                                <div key={i} className="track-input-row essential-row">
                                    <input
                                        placeholder="Artist — Track title"
                                        value={t.title}
                                        onChange={e => updateTrackList(setEssentialTracks, i, 'title', e.target.value)}
                                    />
                                    <input
                                        placeholder="04:17"
                                        className="track-len-input"
                                        value={t.length}
                                        onChange={e => updateTrackList(setEssentialTracks, i, 'length', e.target.value)}
                                    />
                                    <button type="button" className="mini-btn" onClick={() => removeTrackRow(setEssentialTracks, i)}>
                                        ×
                                    </button>
                                </div>
                            ))}
                            <button type="button" className="mini-btn add-btn" onClick={() => addTrackRow(setEssentialTracks)}>
                                + ADD TRACK
                            </button>
                        </div>
                    </>
                )}

                {pubCategory === 'BIOGRAPHY' && (
                    <>
                        <div className="form-row">
                            <label>
                                <span>ARTIST / BAND / ORGANIZATION</span>
                                <input value={artist} onChange={e => setArtist(e.target.value)} required />
                            </label>
                            <label>
                                <span>SINCE</span>
                                <input value={since} onChange={e => setSince(e.target.value)} placeholder="e.g. 1972" required />
                            </label>
                        </div>
                        <div className="track-builder">
                            <div className="track-builder-title">PERSONNEL</div>
                            {personnel.map((member, i) => (
                                <div key={i} className="track-input-row personnel-row">
                                    <input
                                        placeholder="Member name"
                                        value={member}
                                        onChange={e => updatePersonnelRow(i, e.target.value)}
                                        required={i === 0}
                                    />
                                    <button type="button" className="mini-btn" onClick={() => removePersonnelRow(i)}>
                                        ×
                                    </button>
                                </div>
                            ))}
                            <button type="button" className="mini-btn add-btn" onClick={addPersonnelRow}>
                                + ADD MEMBER
                            </button>
                        </div>
                        <div className="track-builder">
                            <div className="track-builder-title">ESSENTIAL TRACKS</div>
                            {essentialTracks.map((t, i) => (
                                <div key={i} className="track-input-row essential-row">
                                    <input
                                        placeholder="Track title"
                                        value={t.title}
                                        onChange={e => updateTrackList(setEssentialTracks, i, 'title', e.target.value)}
                                    />
                                    <input
                                        placeholder="05:12"
                                        className="track-len-input"
                                        value={t.length}
                                        onChange={e => updateTrackList(setEssentialTracks, i, 'length', e.target.value)}
                                    />
                                    <button type="button" className="mini-btn" onClick={() => removeTrackRow(setEssentialTracks, i)}>
                                        ×
                                    </button>
                                </div>
                            ))}
                            <button type="button" className="mini-btn add-btn" onClick={() => addTrackRow(setEssentialTracks)}>
                                + ADD TRACK
                            </button>
                        </div>
                    </>
                )}

                <label>
                    <span>EXCERPT</span>
                    <input value={excerpt} onChange={e => setExcerpt(e.target.value)} required />
                </label>
                <label>
                    <span>BODY (blank line between paragraphs)</span>
                    <textarea rows="6" value={body} onChange={e => setBody(e.target.value)} required />
                </label>
                <div className="form-actions">
                    <div className="form-actions-right">
                        <button type="submit" className="btn-solid">
                            {editingId ? 'UPDATE ARTICLE' : 'SAVE AND PUBLISH'}
                        </button>
                        <button type="button" className="mini-btn" onClick={saveDraft}>
                            SAVE DRAFT
                        </button>
                        <button type="button" className="mini-btn" onClick={loadDraft}>
                            LOAD DRAFT
                        </button>
                    </div>
                    <button
                        type="button"
                        className="mini-btn"
                        onClick={() => {
                            resetForm();
                            navigateTo('feed');
                        }}
                    >
                        CANCEL
                    </button>
                </div>
            </form>
        </section>
    );
}