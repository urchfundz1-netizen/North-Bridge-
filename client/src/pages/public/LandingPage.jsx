/**
 * Public landing page.
 *
 * Presented with the same fixed header as the authenticated app so navigation
 * behaves identically before and after signing in.
 */

import { PublicHeader } from '../../components/Layout.jsx';
import { LinkButton } from '../../components/ui.jsx';
import { IconArrowRight } from '../../components/icons.jsx';

export default function LandingPage() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <PublicHeader />

      <main id="main" className="app-main">
        <section className="hero hero--video hero--centered">
          <div className="hero__video-bg" aria-hidden="true">
            <video
              className="hero__video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/bank-head-office.svg"
            >
              <source src="/bank-hero.webm" type="video/webm" />
              <source src="/bank-hero.mp4" type="video/mp4" />
            </video>
            <div className="hero__video-shade" />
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
