const highlights = ['Strength', 'Conditioning', 'Group classes', 'Personal coaching'];

export function homePage({ plans = [], images = {} } = {}) {
  const planNames = plans.slice(1, 4).map((plan) => plan[0]);
  const programCards = ['Build confidence and find your rhythm.','Learn new lifts and build strength.','Push further with focused coaching.'];
  const programImages = [4, 3, 1];
  const galleryImages = [7, 11, 12, 13];
  const planCards = plans.slice(1, 4).map((plan, index) => `<article class="c h home-plan-card" data-plan-index="${index}"><div class="lb">${plan[1]} month${plan[1] > 1 ? 's' : ''}</div><h3 class="dp">${plan[0]}</h3><div class="home-plan-price">₹${Number(plan[2]).toLocaleString('en-IN')}</div><p class="mu">${plan[4]}</p><a class="b s" href="#signup">Choose this plan <span aria-hidden="true">→</span></a></article>`).join('');

  return `<section class="hero hero-live">
    <div class="hero-media" aria-hidden="true"><img class="hero-rope-photo" src="/images/battle-rope.jpg" alt=""><span class="hero-shade"></span></div>
    <div class="hero-orbit hero-orbit-one" aria-hidden="true"></div><div class="hero-orbit hero-orbit-two" aria-hidden="true"></div>
    <div class="w hero-copy">
      <div class="hero-kicker"><span class="hero-pulse-dot"></span> IRONPULSE GYM <span class="hero-kicker-divider">/</span> TRAIN WITH INTENT</div>
      <h1 class="dp hero-title">Find your<br><em>next rep.</em></h1>
      <p class="hero-description">Build strength. Find your rhythm. Our coaches and community help you move forward, one session at a time.</p>
      <div class="hero-actions"><a class="b hero-primary" href="#plans">Find your plan <span aria-hidden="true">↗</span></a><a class="b g hero-secondary" href="#schedule"><span class="hero-play" aria-hidden="true">▶</span> Book a free trial</a></div>
      <div class="hero-proof"><div class="hero-avatars" aria-hidden="true"><span>R</span><span>M</span><span>A</span><span class="hero-avatar-plus">+</span></div><div><div class="hero-stars" aria-label="Rated five stars">★★★★★</div><div class="hero-proof-copy">A stronger crew starts here</div></div></div>
      <div class="hero-tags" aria-label="Training options">${highlights.map((item) => `<span>${item}</span>`).join('')}</div>
      ${planNames.length ? `<p class="hero-plan-note">Plans for every pace <span aria-hidden="true">·</span> ${planNames.join(' · ')}</p>` : ''}
    </div>
    <div class="hero-float"><span class="hero-float-icon" aria-hidden="true">↗</span><div class="lb">Make every session count</div><strong class="dp">Stronger<br>starts today.</strong><a href="#programs">Explore training <span aria-hidden="true">→</span></a></div>
    <div class="hero-scroll" aria-hidden="true"><span></span> SCROLL TO EXPLORE</div>
  </section>
  <section class="w hero-stats"><div><div class="dp ac" data-n="1200" data-s="+">0</div><div class="lb">Members moving forward</div></div><div><div class="dp ac" data-n="6" data-s="">0</div><div class="lb">Coaches in your corner</div></div><div><div class="dp ac" data-n="40" data-s="+">0</div><div class="lb">Weekly classes to choose from</div></div></section>
  <section class="w home-section"><div class="lb">PROGRAMS BY LEVEL</div><h2 class="dp home-section-title">Different routes.<br>Same ground.</h2><div class="g">${programCards.map((copy, i) => `<a href="#programs" class="c h home-program-card"><img class="ph" alt="${['Beginner','Intermediate','Advanced'][i]} level training" src="${images[programImages[i]] || ''}"><div class="home-program-copy"><div class="lb">${['Easy','Medium','Hard'][i]} level</div><p>${copy}</p></div></a>`).join('')}</div></section>
  <section class="w home-section"><div class="lb">THE FLOOR</div><h2 class="dp home-section-title">Room to work.<br>People to push you.</h2><div class="gl home-gallery">${galleryImages.map((id) => `<img loading="lazy" alt="Inside the IronPulse gym" src="${images[id] || ''}">`).join('')}</div></section>
  <section class="w home-community"><img loading="lazy" class="home-community-photo" src="${images[2] || ''}" alt="Members celebrating a workout"><div><div class="lb">COMMUNITY</div><h2 class="dp home-section-title">Train with people who notice.</h2><p class="mu">A coach on the floor, a crew that remembers your name, and small wins worth celebrating. You bring the effort. We bring the energy.</p><a class="b g" href="#schedule">See the schedule <span aria-hidden="true">→</span></a></div></section>
  <section class="w home-section"><div class="lb">MEMBERSHIPS</div><h2 class="dp home-section-title">Find your starting point.</h2><div class="g">${planCards}</div></section>
  <section class="w"><div class="home-banner"><div><div class="lb">YOUR NEXT REP IS WAITING</div><h2 class="dp">You vs you.</h2></div><a class="b" href="#plans">Start today <span aria-hidden="true">↗</span></a></div></section>`;
}
