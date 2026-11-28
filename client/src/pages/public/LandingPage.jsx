/**
 * Public landing page.
 *
 * Presented with the same fixed header as the authenticated app so navigation
 * behaves identically before and after signing in.
 */

import { useEffect, useRef, useState } from 'react';
import { PublicHeader } from '../../components/Layout.jsx';
import { LinkButton } from '../../components/ui.jsx';
import { IconArrowRight } from '../../components/icons.jsx';

export default function LandingPage() {
  const videoRef = useRef(null);
  const [playBlocked, setPlayBlocked] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    // Mobile Safari/Chrome only autoplay inline video when it is explicitly
    // muted; set the property again in case the browser ignored the markup.
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      const result = video.play();
      if (result?.then) {
        result.then(() => setPlayBlocked(false)).catch(() => setPlayBlocked(true));
      }
    };

    attemptPlay();
    video.addEventListener('loadeddata', attemptPlay);
    return () => video.removeEventListener('loadeddata', attemptPlay);
  }, []);

  const startVideo = () => {
    const result = videoRef.current?.play();
    if (result?.then) result.then(() => setPlayBlocked(false)).catch(() => {});
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <PublicHeader />

      <main id="main" className="app-main">
        <section className="hero hero--video hero--centered">
          <div className="hero__video-bg">
            <video
              ref={videoRef}
              className="hero__video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/bank-head-office.svg"
              aria-hidden="true"
            >
              <source src="/bank-hero.mp4" type="video/mp4" />
            </video>
            <div className="hero__video-shade" aria-hidden="true" />
            {playBlocked ? (
              <button type="button" className="hero__video-play" onClick={startVideo}>
                Tap to play video
              </button>
            ) : null}
          </div>
          <div className="container hero__grid hero__grid--single">
            <div className="hero__panel">
              <h1
                className="text-3xl mt-4"
                style={{ color: 'var(--white)', letterSpacing: '-0.03em', maxWidth: '18ch' }}
              >
                Explore banking workflows, without the risk.
              </h1>
              <div className="hero__actions">
                <LinkButton to="/register" variant="accent" size="lg" icon={IconArrowRight}>
                  Create an Account
                </LinkButton>
                <LinkButton to="/login" variant="onDark" size="lg">
                  Sign in
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
