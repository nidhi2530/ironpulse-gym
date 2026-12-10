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
  const imageIds = [21, 22, 23, 24, 25, 26];
  const items = trainers.map((entry, trainerIndex) => {
    const photoId = trainerPhotos[entry[0]] || imageIds[trainerIndex % imageIds.length];
    return {
      src: images[photoId] || images[21],
      alt: `${entry[0]}, ${entry[1]} trainer at IronPulse Gym`,
      title: entry[0],
      subtitle: entry[1],
      classes: classes.filter((item) => item[3] === trainerIndex).length,
      booked: bookings.includes(entry[0]),
      summary: 'Personal coaching shaped around good technique, steady progress, and the goals that matter to you.',
    };
  });
  const carouselItems = escapeHtml(JSON.stringify(items));

  return `<div class="w trainer-page">
    <div class="trainer-intro trainer-intro-centered"><div class="lb">Meet your coaching team</div><h2 class="dp">Meet your coaches.</h2><p class="mu">Select a coach to pause the carousel and explore their profile.</p></div>
    <section class="trainer-showcase" aria-label="Trainer profiles"><div class="trainer-visual"><div id="trainer-carousel-root" data-trainer-items="${carouselItems}" data-initial-index="${safeIndex}" style="width:100%;height:100%;position:relative"><span class="trainer-carousel-fallback">Meet the IronPulse coaching team</span></div></div></section>
    <div class="trainer-footnote trainer-footnote-centered"><span>${String(safeIndex + 1).padStart(2, '0')}</span><p>Drag to browse. Click any card to pause and view the trainer details.</p><span>${trainers.length} COACHES</span></div>
  </div>`;
}
