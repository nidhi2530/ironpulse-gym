import React, { Component, useCallback, useEffect, useState } from 'react';
import parse from 'html-react-parser';
import DOMPurify from 'dompurify';
import CircularCarousel from './components/CircularCarousel.jsx';

function parseAppView(markup, runtime) {
  return parse(DOMPurify.sanitize(markup), {
    replace(node) {
      if (node.attribs?.id !== 'trainer-carousel-root') return undefined;
      let items = [];
      try {
        items = JSON.parse(node.attribs['data-trainer-items'] || '[]');
      } catch {
        return <p className="mu">Trainer portraits could not be loaded.</p>;
      }

      const selectTrainer = (index) => runtime?.dispatch('click', {
        target: {
          closest: (selector) => selector === '[data-a]' ? { dataset: { a: `tr:${index}` } } : null,
        },
      });

      return (
        <CircularCarousel
          key="ironpulse-trainer-carousel"
          items={items}
          initialIndex={Number(node.attribs['data-initial-index']) || 0}
          preset="cylinder"
          intro="rise"
          cardWidth={208}
          aspectRatio={0.8}
          gap={18}
          autoplay="drift"
          speed={8}
          pauseOnHover
          focusOnClick
          parallax={0.18}
          stretch={0.2}
          depthFade={0.64}
          fadeColor="var(--sf)"
          cornerRadius={18}
          captions
          ariaLabel="IronPulse trainer profiles"
          className="trainer-react-carousel"
          style={{ width: '100%', height: '100%' }}
          onChange={selectTrainer}
        />
      );
    },
  });
}

class AppErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="w">
        <section className="c" role="alert">
          <div className="lb">IRONPULSE ERROR</div>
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
  const [view, setView] = useState('');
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
            <main className="w"><section className="c" role="alert"><div className="lb">STARTUP ERROR</div><h1 className="dp">IronPulse could not start.</h1><p className="mu">{String(startupError.message || 'Refresh this page and try again.')}</p><button className="b" onClick={() => window.location.reload()}>Try again</button></section></main>
          ) : view ? parseAppView(view, runtime) : (
            <main className="w startup-loading" role="status" aria-live="polite"><div className="lb">IRONPULSE</div><h1 className="dp">Loading your gym experience</h1><p className="mu">Connecting your training space…</p></main>
          )}
        </div>
        <div id="md">{modal ? parse(DOMPurify.sanitize(modal)) : null}</div>
        <div id="toast" className={notice ? 's' : ''} role="status" aria-live="polite">{notice}</div>
      </div>
    </AppErrorBoundary>
  );
}
