function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function trainerPageHtml({ trainers, classes, index, bookings, images, trainerPhotos }) {
  if (!trainers.length) {
    return '<div class="w">No trainers are available right now. Please check back soon.</div>';
  }

  const safeIndex = ((index || 0) % trainers.length + trainers.length) % trainers.length;
  const trainer = trainers[safeIndex];
  const imageIds = [21, 22, 23, 24, 25, 26];
  const items = trainers.map((entry, trainerIndex) => {
    const photoId = trainerPhotos[entry[0]] || imageIds[trainerIndex % imageIds.length];
    return {
      src: images[photoId] || images[21],
      alt: `${entry[0]}, ${entry[1]} trainer at IronPulse Gym`,
      title: entry[0],
      subtitle: entry[1],
    };
  });
  const carouselItems = escapeHtml(JSON.stringify(items));
  const sessionCount = classes.filter((item) => item[3] === safeIndex).length;
  const isBooked = bookings.includes(trainer[0]);

  return `<div class="w trainer-page">
    <div class="trainer-intro"><div class="lb">Meet your coaching team</div><h2 class="dp">Find your pace.<br>Build your strength.</h2><p class="mu">Choose a coach who fits your goals, then book a session to get started.</p></div>
    <section class="trainer-showcase" aria-label="Trainer profiles">
      <div class="trainer-visual"><div id="trainer-carousel-root" data-trainer-items="${carouselItems}" data-initial-index="${safeIndex}" style="width:100%;height:100%;position:relative"><span class="trainer-carousel-fallback">Meet the IronPulse coaching team</span></div></div>
      <article class="trainer-profile"><div class="lb">Trainer profile · ${String(safeIndex + 1).padStart(2, '0')} / ${String(trainers.length).padStart(2, '0')}</div><h3 class="dp">${escapeHtml(trainer[0])}</h3><div class="trainer-specialty">${escapeHtml(trainer[1])}</div><p class="mu">Personal coaching shaped around good technique, steady progress, and the goals that matter to you.</p><div class="trainer-facts"><div><b>${sessionCount}</b><span>classes this week</span></div><div><b>1:1</b><span>personal coaching</span></div></div><div class="trainer-tags"><span>${escapeHtml(trainer[1].split(' & ')[0])}</span><span>Goal focused</span><span>All levels</span></div><div class="trainer-profile-actions"><button class="b" data-a="book:${escapeHtml(trainer[0])}">${isBooked ? 'Session booked' : 'Book a session'}</button><div class="trainer-controls"><span class="trainer-carousel-hint">Drag or use arrow keys</span></div></div></article>
    </section><div class="trainer-footnote"><span>01</span><p>Meet the team. Explore each coach and book the person who feels right for your next step.</p><span>${trainers.length} COACHES</span></div>
  </div>`;
}
