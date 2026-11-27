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
        <section className="hero hero--animated hero--centered">
          <div className="hero__bg" aria-hidden="true">
            <span className="hero__bg-orb hero__bg-orb--1" />
            <span className="hero__bg-orb hero__bg-orb--2" />
            <span className="hero__bg-orb hero__bg-orb--3" />
          </div>
          <div className="container hero__grid hero__grid--single">
            <div className="hero__panel">
              <h1
                className="text-3xl mt-4"
                style={{ color: 'var(--white)', letterSpacing: '-0.03em', maxWidth: '18ch' }}
              >
                Explore banking workflows, without the risk.
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: '52ch', margin: '0.75rem 0 0' }}>
                Fictional banking demo. No real accounts, money or credentials.
              </p>

              <div className="hero__actions">
                <LinkButton to="/register" variant="accent" size="lg" icon={IconArrowRight}>
                  Create a demo account
                </LinkButton>
                <LinkButton to="/login" variant="onDark" size="lg">
                  Sign in to demo
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
