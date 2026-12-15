import { useEffect, useRef, useState } from 'react';
import { fetchAudiusRandomTrack } from '../utils/audiusApi';
import { formatSeconds } from '../utils/dateHelpers';

// audio player & spinning vinyl logo
export default function AudioPlayer() {
  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);

  const loadRandomTrack = async (autoPlay = false) => {
    setLoading(true);
    try {
      const next = await fetchAudiusRandomTrack();
      setTrack(next);
      setCurrentTime(0);
      setDuration(next.duration || 0);
      if (audioRef.current) {
        audioRef.current.src = next.preview;
        audioRef.current.load();
        if (autoPlay) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
          setIsPlaying(false);
        }
      }
    } catch {
      setTrack({ title: 'Unable to reach Audius', artist: '', preview: '' });
      setIsPlaying(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRandomTrack(false);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  useEffect(() => {
    const checkOverflow = () => {
      if (!wrapRef.current || !textRef.current) return;
      setOverflows(textRef.current.scrollWidth > wrapRef.current.clientWidth + 2);
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [track]);

  const togglePlay = () => {
    if (!audioRef.current || !track?.preview) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = e => {
    if (!audioRef.current || !barRef.current || !duration || !track?.preview) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const nextTime = ratio * duration;
    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSeekKeyDown = e => {
    if (!audioRef.current || !duration || !track?.preview) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextTime = Math.min(duration, currentTime + 5);
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextTime = Math.max(0, currentTime - 5);
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const label = track ? (track.artist ? `${track.title} — ${track.artist}` : track.title) : 'Loading track...';

  return (
    <div className="deezer-player">
      <audio
        ref={audioRef}
        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration || duration)}
        onEnded={() => loadRandomTrack(true)}
      />
      {/* spinning vinyl */}
      <div
        className={`player-vinyl ${isPlaying ? 'is-playing' : 'is-paused'}`}
        aria-hidden="true"
        title={isPlaying ? 'Playing' : 'Paused'}
      >
        <svg viewBox="0 0 44 44" className="player-vinyl-svg">
          <circle cx="22" cy="22" r="21" fill="var(--ink)" />
          <circle cx="22" cy="22" r="17" fill="none" stroke="var(--paper)" strokeWidth="0.7" opacity="0.28" />
          <circle cx="22" cy="22" r="13.5" fill="none" stroke="var(--paper)" strokeWidth="0.7" opacity="0.22" />
          <path d="M22 4 A18 18 0 0 1 36 11" fill="none" stroke="var(--paper)" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" />
          <circle cx="22" cy="22" r="7" fill="var(--paper)" />
          <circle cx="22" cy="22" r="2.2" fill="var(--ink)" />
          <circle cx="22" cy="17.2" r="0.9" fill="var(--ink)" opacity="0.75" />
        </svg>
      </div>
      <div className="deezer-content">
        <div className="deezer-top">
          <div className="deezer-marquee-wrap" ref={wrapRef}>
            <div className={`deezer-marquee-track ${overflows ? 'is-scrolling' : ''}`}>
              <span className="deezer-label" ref={textRef}>{label}</span>
              {overflows && <span className="deezer-label" aria-hidden="true">{label}</span>}
            </div>
          </div>
          <div className="deezer-controls">
            <button
              type="button"
              className="deezer-btn deezer-icon-btn"
              onClick={togglePlay}
              disabled={loading || !track?.preview}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="player-icon" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" fill="currentColor" />
                  <rect x="14" y="4" width="4" height="16" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="player-icon" aria-hidden="true">
                  <polygon points="6,4 20,12 6,20" fill="currentColor" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="deezer-btn deezer-icon-btn"
              onClick={() => loadRandomTrack(true)}
              disabled={loading}
              aria-label="Next track"
              title="Next track"
            >
              <svg viewBox="0 0 24 24" className="player-icon" aria-hidden="true">
                <polygon points="5,4 15,12 5,20" fill="currentColor" />
                <rect x="17" y="4" width="3" height="16" fill="currentColor" />
              </svg>
            </button>
            <div className="volume-control">
              <button
                type="button"
                className="deezer-btn deezer-icon-btn volume-btn"
                onClick={() => setMuted(m => !m)}
                aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}
                title={muted || volume === 0 ? 'Unmute' : 'Mute'}
              >
                {muted || volume === 0 ? (
                  <svg viewBox="0 0 24 24" className="player-icon" aria-hidden="true">
                    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" />
                    <line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" strokeWidth="2" />
                    <line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" strokeWidth="2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="player-icon" aria-hidden="true">
                    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9.5 9.5 0 0 1 0 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </button>
              <div className="volume-slider-wrap">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={muted ? 0 : volume}
                  onChange={e => {
                    const val = parseFloat(e.target.value);
                    setVolume(val);
                    if (val > 0 && muted) setMuted(false);
                  }}
                  className="volume-slider"
                  aria-label="Volume"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="deezer-progress-row">
          <span className="deezer-time">{formatSeconds(currentTime)}</span>
          <div
            ref={barRef}
            className={`deezer-progress-bar ${track?.preview && duration > 0 ? 'is-interactive' : ''}`}
            onClick={handleSeek}
            onKeyDown={handleSeekKeyDown}
            role="slider"
            tabIndex={0}
            aria-label="Seek audio position"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration || 0)}
            aria-valuenow={Math.round(currentTime || 0)}
          >
            <div className="deezer-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="deezer-time">{formatSeconds(duration)}</span>
        </div>
      </div>
    </div>
  );
}
