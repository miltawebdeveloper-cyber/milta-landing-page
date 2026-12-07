import { useState } from 'react';
import { Play } from 'lucide-react';
import './VideoFrame.css';

/** Turns a YouTube or Vimeo page link into an embeddable player URL. Returns null for files. */
function toEmbedUrl(src) {
  try {
    const url = new URL(src, window.location.href);
    const host = url.hostname.replace(/^www\./, '');
    let embed = null;
    if (host === 'youtu.be') embed = `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`;
    else if (host.endsWith('youtube.com')) {
      const id = url.searchParams.get('v') || url.pathname.split('/').pop();
      embed = `https://www.youtube-nocookie.com/embed/${id}`;
    } else if (host.endsWith('vimeo.com')) embed = `https://player.vimeo.com/video/${url.pathname.split('/').pop()}`;
    if (!embed) return null;
    const out = new URL(embed);
    out.searchParams.set('autoplay', '1');
    out.searchParams.set('rel', '0');
    return out.toString();
  } catch {
    return null;
  }
}

/**
 * A video slot. With no `src` it shows the styled frame and play button, ready for
 * the video to be added in content.js. With a `src` the button starts playback.
 */
export default function VideoFrame({ src = '', poster = '', label = 'Video', variant = 'stage', className = '' }) {
  const [playing, setPlaying] = useState(false);
  const embed = src ? toEmbedUrl(src) : null;

  return (
    <div className={`vframe vframe--${variant} ${className}`}>
      {playing && src ? (
        embed ? (
          <iframe
            className="vframe__media"
            src={embed}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video className="vframe__media" src={src} poster={poster || undefined} controls autoPlay playsInline />
        )
      ) : (
        <>
          {poster ? (
            <img className="vframe__poster" src={poster} alt="" />
          ) : (
            <div className="vframe__art" aria-hidden="true">
              <span className="vframe__cross vframe__cross--h" />
              <span className="vframe__cross vframe__cross--v" />
              <span className="vframe__ring" />
              <span className="vframe__corner vframe__corner--tl" />
              <span className="vframe__corner vframe__corner--tr" />
              <span className="vframe__corner vframe__corner--bl" />
              <span className="vframe__corner vframe__corner--br" />
            </div>
          )}
          <button
            type="button"
            className="vframe__play"
            onClick={() => setPlaying(true)}
            disabled={!src}
            aria-label={label}
          >
            <span className="vframe__pulse" aria-hidden="true" />
            <span className="vframe__pulse vframe__pulse--late" aria-hidden="true" />
            <Play size={28} fill="currentColor" strokeWidth={0} />
          </button>
        </>
      )}
    </div>
  );
}
