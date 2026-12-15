import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import parse, { domToReact } from 'html-react-parser';
import DOMPurify from 'dompurify';
import CircularCarousel from './components/CircularCarousel.jsx';
import TiltedCard from './components/TiltedCard.jsx';
import { homePage } from './home.js';
import { motivationTickerMarkup } from './motivationTicker.js';

const instantImages = Object.fromEntries([1, 2, 3, 4, 7, 11, 12, 13].map((id) => [id, `/images/ironpulse-${id}.jpg`]));
const instantPlans = [
  ['Basic', 1, 1500, 0, 'Gym floor, locker, free assessment'],
  ['Standard', 3, 4000, 5, 'Floor, group classes, locker'],
  ['Premium', 6, 7500, 10, 'All classes, diet plan, 2 PT a month'],
];
const instantLanding = `${motivationTickerMarkup()}<header class="p"><div class="bar"><a href="#home" class="lg dp" aria-label="Kratos home"><span class="brand-mark brand-mark-nav" aria-hidden="true"></span></a><nav class="n"><a href="#plans">Plans</a><a href="#trainers">Trainers</a><details class="nav-programs"><summary>Programs</summary><div class="nav-programs-menu"><a href="#programs">Workouts</a><a href="#nutrition">Nutritions</a></div></details><a href="#schedule">Schedule</a></nav><a class="b s" href="#signup">Enroll</a></div></header><main>${homePage({ plans: instantPlans, images: instantImages })}</main><footer>© 2026 Kratos · 12 Fitness Avenue, Panvel · Mon to Sat, 5:30 AM to 10:30 PM · Developed by - Nidhi Dattatray Gawas</footer>`;

function parseAppView(markup) {
  return parse(DOMPurify.sanitize(markup), {
    replace(node) {
      if (node.attribs?.id === 'landing-intro-root') return <LandingIntro key="ironpulse-landing-intro" />;
      if (node.attribs?.class?.split(/\s+/).includes('membership-reflective-root')) {
        const children = domToReact(node.children);
        const featured = node.attribs['data-featured'] === 'true';
        return (
          <TiltedCard
              key={`membership-card-${node.attribs['data-plan-index']}`}
              className={`membership-card${featured ? ' is-featured' : ''}`}
              containerWidth="100%"
              containerHeight="360px"
              imageWidth="100%"
              imageHeight="100%"
              radius={20}
              rotateAmplitude={8}
              scaleOnHover={1.025}
              glare={0.16}
              shadow={0.22}
              parallax={0.15}
              gyroscope={false}
              introDelay={Number(node.attribs['data-plan-index'] || 0) * 90}
              captionText=""
              showTooltip={false}
            >
              {children}
          </TiltedCard>
        );
      }
      if (node.attribs?.class?.split(/\s+/).includes('home-plan-card')) {
        const children = domToReact(node.children);
        const index = Number(node.attribs['data-plan-index']) || 0;
        return (
          <TiltedCard
              key={`home-plan-card-${index}`}
              className="home-plan-tilted"
              containerWidth="100%"
              containerHeight="260px"
              imageWidth="100%"
              imageHeight="100%"
              radius={20}
              rotateAmplitude={8}
              scaleOnHover={1.025}
              glare={0.16}
              shadow={0.22}
              parallax={0.15}
              gyroscope={false}
              introDelay={index * 90}
              showTooltip={false}
            >
              <article className="c h home-plan-card">{children}</article>
          </TiltedCard>
        );
      }
      if (node.attribs?.id !== 'trainer-carousel-root') return undefined;
      let items = [];
      try {
        items = JSON.parse(node.attribs['data-trainer-items'] || '[]');
      } catch {
        return <p className="mu">Trainer portraits could not be loaded.</p>;
      }
      return (
        <TrainerCarouselView
          key="ironpulse-trainer-carousel"
          items={items}
          initialIndex={Number(node.attribs['data-initial-index']) || 0}
        />
      );
    },
  });
}

let landingIntroSeen = false;

function LandingIntro() {
  const [visible, setVisible] = useState(() => {
    if (landingIntroSeen) return false;
    landingIntroSeen = true;
    try {
      if (sessionStorage.getItem('kratos-landing-intro-seen') === 'true') return false;
      sessionStorage.setItem('kratos-landing-intro-seen', 'true');
    } catch {}
    return true;
  });
  const [leaving, setLeaving] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => {
    clearTimeout(timeoutRef.current);
  }, []);

  const enterSite = () => {
    if (leaving) return;
    landingIntroSeen = true;
    try { sessionStorage.setItem('kratos-landing-intro-seen', 'true'); } catch {}
    setLeaving(true);
    timeoutRef.current = setTimeout(() => {
      setVisible(false);
    }, 1000);
  };

  const stopAtIntroLength = (event) => {
    if (event.currentTarget.currentTime >= 5.5) {
      event.currentTarget.pause();
      enterSite();
    }
  };

  if (!visible) return null;
  return (
    <section className={`landing-intro${leaving ? ' is-flipping' : ''}`} aria-label="Kratos introduction">
      <video className="landing-intro-video" autoPlay muted playsInline preload="auto" onTimeUpdate={stopAtIntroLength} onEnded={enterSite} onError={() => setVideoError(true)}>
        <source src="/videos/ironpulse-intro.mp4" type="video/mp4" />
      </video>
      <div className="landing-intro-shade" />
      <a className="landing-intro-brand" href="#home" aria-label="Kratos home"><span className="brand-mark brand-mark-intro" aria-hidden="true" /></a>
      <div className="landing-intro-copy">
        <div className="lb">TRAIN WITH INTENT</div>
        <h1 className="dp">Every rep<br /><em>starts here.</em></h1>
        <p>{videoError ? 'Your training starts now.' : 'Strength is built one moment at a time.'}</p>
      </div>
      <div className="landing-intro-footer"><span>KRATOS GYM</span><i /><span>{videoError ? 'VIDEO UNAVAILABLE' : 'MOVE WITH PURPOSE'}</span></div>
      <button className="landing-intro-skip" type="button" onClick={enterSite}>{videoError ? 'Enter site' : 'Skip intro'} <span aria-hidden="true">↗</span></button>
    </section>
  );
}

function TrainerCarouselView({ items, initialIndex }) {
  const [paused, setPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedTrainer = selectedIndex === null ? null : items[selectedIndex];
  const closeProfile = () => {
    setSelectedIndex(null);
    setPaused(false);
  };

  useEffect(() => {
    if (!selectedTrainer) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeProfile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTrainer]);

  const renderCard = (trainer) => (
    <div className="trainer-card-preview">
      <span>{trainer.title}</span>
      <small>{trainer.subtitle}</small>
      <i>View profile</i>
    </div>
  );

  return (
    <div className="trainer-carousel-shell">
      <CircularCarousel
        items={items}
        initialIndex={initialIndex}
        preset="orbit"
        tilt={0}
        intro="rise"
        cardWidth={290}
        aspectRatio={0.74}
        gap={38}
        autoplay="drift"
        paused={paused}
        speed={7}
        pauseOnHover
        focusOnClick
        parallax={0.14}
        stretch={0.18}
        depthFade={0.42}
        fadeColor="var(--sf)"
        cornerRadius={18}
        ariaLabel="Trainer profile carousel. Click a coach to pause and view details."
        className="trainer-react-carousel"
        renderCard={renderCard}
        style={{ width: '100%', height: '100%' }}
        onItemClick={(_, index) => { setSelectedIndex(index); setPaused(true); }}
      />
      {selectedTrainer && createPortal(
        <div className="trainer-profile-backdrop" onClick={(event) => { if (event.target === event.currentTarget) closeProfile(); }}>
          <article className="trainer-profile-popout" role="dialog" aria-modal="true" aria-labelledby="trainer-popout-name">
            <div className="trainer-profile-popout-photo">
              <img src={selectedTrainer.src} alt={selectedTrainer.alt} />
              <span>KRATOS COACH · {String(selectedIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
            </div>
            <div className="trainer-profile-popout-content">
              <button className="trainer-profile-close" type="button" aria-label="Close trainer profile" onClick={closeProfile}>×</button>
              <div className="lb">Meet your coach</div>
              <h2 className="dp" id="trainer-popout-name">{selectedTrainer.title}</h2>
              <div className="trainer-popout-specialty">{selectedTrainer.subtitle}</div>
              <p>{selectedTrainer.summary}</p>
              <div className="trainer-popout-stats"><div><b>{selectedTrainer.classes}</b><span>classes this week</span></div><div><b>1:1</b><span>personal coaching</span></div></div>
              <div className="trainer-popout-tags"><span>{selectedTrainer.subtitle.split(' & ')[0]}</span><span>Goal focused</span><span>All levels</span></div>
              <div className="trainer-popout-actions">
                <button className="b" data-a={`book:${selectedTrainer.title}`}>{selectedTrainer.booked ? 'Session booked' : 'Book a session'}</button>
              </div>
            </div>
          </article>
        </div>
      , document.body)}
    </div>
  );
}

class AppErrorBoundary extends Component {
  state = { failed: false };

  componentDidCatch(error, info) {
    console.error('Kratos page render failed:', error, info);
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="w">
        <section className="c" role="alert">
          <div className="lb">KRATOS ERROR</div>
          <h1 className="dp">This page could not load.</h1>
          <p className="mu">Refresh the page to try again, or return to the home page.</p>
          <div className="row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap' }}>
            <button className="b" onClick={() => window.location.reload()}>Refresh page</button>
            <a className="b g" href="#home">Go to home</a>
          </div>
        </section>
      </main>
    );
  }
}

export default function App() {
  const [view, setView] = useState(instantLanding);
  const [modal, setModal] = useState('');
  const [notice, setNotice] = useState('');
  const [runtime, setRuntime] = useState(null);
  const [startupError, setStartupError] = useState(null);

  useEffect(() => {
    let active = true;
    let destroyRuntime;
    import('./legacy.js')
      .then(({ mountIronPulse }) => {
        if (!active) return;
        const appRuntime = mountIronPulse(setView, setModal, setNotice);
        destroyRuntime = appRuntime.destroy;
        setRuntime(appRuntime);
      })
      .catch((error) => setStartupError(error));
    return () => {
      active = false;
      destroyRuntime?.();
    };
  }, []);

  const dispatch = useCallback((eventName) => (event) => {
    runtime?.dispatch(eventName, event);
  }, [runtime]);

  return (
    <AppErrorBoundary>
      <div onClick={dispatch('click')} onInput={dispatch('input')} onChange={dispatch('change')} onSubmit={dispatch('submit')} onKeyDown={dispatch('keydown')}>
        <div id="app">
          {startupError ? (
            <main className="w"><section className="c" role="alert"><div className="lb">STARTUP ERROR</div><h1 className="dp">Kratos could not start.</h1><p className="mu">{String(startupError.message || 'Refresh this page and try again.')}</p><button className="b" onClick={() => window.location.reload()}>Try again</button></section></main>
          ) : view ? parseAppView(view) : (
            <main className="w startup-loading" role="status" aria-live="polite"><div className="lb">KRATOS</div><h1 className="dp">Loading your gym experience</h1><p className="mu">Connecting your training space…</p></main>
          )}
        </div>
        <div id="md">{modal ? parse(DOMPurify.sanitize(modal)) : null}</div>
        <div id="toast" className={notice ? 's' : ''} role="status" aria-live="polite">{notice}</div>
      </div>
    </AppErrorBoundary>
  );
}
