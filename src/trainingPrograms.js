import { exerciseIllustrationSvg } from './exerciseIllustrations.js';

const strengthDays = [
  {
    day: '01', title: 'Push', focus: 'Chest · shoulders · triceps', level: 'Strength', pose: 'dumbbell-press', alt: 'Athlete performing a dumbbell chest press', imageSrc: '/images/program-triceps.jpg', imageAlt: 'Athlete performing a cable triceps pressdown',
    exercises: [['Dumbbell bench press','3 × 8–10'],['Incline dumbbell press','3 × 10'],['Seated shoulder press','3 × 8–10'],['Lateral raise','3 × 12–15'],['Rope triceps pressdown','3 × 12–15']],
  },
  {
    day: '02', title: 'Lower body A', focus: 'Quads · glutes · calves', level: 'Strength', pose: 'squat', alt: 'Athlete performing a controlled squat', imageSrc: '/images/program-lower-body.jpg', imageAlt: 'Athlete performing a leg press',
    exercises: [['Goblet squat','3 × 8–10'],['Leg press','3 × 10–12'],['Reverse lunge','3 × 8 each side'],['Leg extension','3 × 12'],['Standing calf raise','3 × 12–15']],
  },
  {
    day: '03', title: 'Pull', focus: 'Back · biceps · traps', level: 'Strength', pose: 'row', alt: 'Athlete performing a seated cable row', imageSrc: '/images/program-lat-pulldown.jpg', imageAlt: 'Athlete performing a lat pulldown',
    exercises: [['Lat pulldown','3 × 8–12'],['Seated cable row','3 × 10'],['Face pull','3 × 12–15'],['Dumbbell shrug','3 × 12'],['Hammer curl','3 × 10–12']],
  },
  {
    day: '04', title: 'Shoulders & arms', focus: 'Delts · biceps · triceps', level: 'Strength', pose: 'shoulder-press', alt: 'Athlete training shoulders with dumbbells', imageSrc: '/images/program-landmine-press.jpg', imageAlt: 'Athlete performing a landmine press',
    exercises: [['Landmine press','3 × 8 each side'],['Cable lateral raise','3 × 12'],['EZ-bar curl','3 × 10–12'],['Overhead triceps extension','3 × 10–12'],['Farmer carry','3 × 30 seconds']],
  },
  {
    day: '05', title: 'Lower body B', focus: 'Hamstrings · glutes · core', level: 'Strength', pose: 'deadlift', alt: 'Athlete performing a Romanian deadlift', imageSrc: '/images/program-lower-body-b.jpg', imageAlt: 'Athlete squatting with a barbell',
    exercises: [['Romanian deadlift','3 × 8–10'],['Hip thrust','3 × 10'],['Seated hamstring curl','3 × 10–12'],['Bird dog','3 × 8 each side'],['Front plank','3 × 30–45 seconds']],
  },
  {
    day: '06', title: 'Full body conditioning', focus: 'Power · stamina · coordination', level: 'Conditioning', pose: 'battle-ropes', alt: 'Athlete training with battle ropes', imageSrc: '/images/program-kettlebell-conditioning.jpg', imageAlt: 'Athlete preparing to lift a kettlebell',
    exercises: [['Kettlebell deadlift','3 × 10'],['Incline push-up','3 × 8–12'],['Suspension row','3 × 10'],['Alternating step-up','3 × 8 each side'],['Battle ropes','6 × 20 seconds']],
  },
  {
    day: '07', title: 'Yoga & recovery', focus: 'Mobility · breathing · reset', level: 'Recovery', pose: 'yoga-rest', alt: 'Athlete holding a restorative yoga stretch', imageSrc: '/images/program-yoga-flow.jpg', imageAlt: 'Athlete demonstrating an inverted yoga pose',
    exercises: [['Cat–cow flow','2 × 8 breaths'],['Low lunge','2 × 30 seconds each side'],['Seated hamstring fold','2 × 30 seconds'],['Supine twist','2 × 30 seconds each side'],['Relaxed breathing','5 minutes']],
  },
];

const yogaDays = [
  { day: '01', title: 'Wake up flow', focus: 'Easy movement · full body', pose: 'sun-flow', alt: 'Athlete flowing through a sun salutation', imageSrc: '/images/program-yoga-warmup.jpg', imageAlt: 'Athlete flowing through cat-cow warmup poses', poses: ['Mountain pose','Half lift to forward fold','Low lunge','Downward-facing dog','Child’s pose'] },
  { day: '02', title: 'Open the hips', focus: 'Hips · glutes · inner thighs', pose: 'hip-opener', alt: 'Athlete practicing a seated hip-opening yoga pose', imageSrc: '/images/program-yoga-low-lunge.jpg', imageAlt: 'Athlete practicing a low lunge pose', poses: ['Bound-angle pose','Low lunge','Figure-four stretch','Lizard lunge','Reclined twist'] },
  { day: '03', title: 'Spine & shoulders', focus: 'Upper back · chest · shoulders', pose: 'chest-open', alt: 'Athlete stretching the shoulders and upper back', imageSrc: '/images/program-yoga-puppy.jpg', imageAlt: 'Athlete holding an extended puppy pose', poses: ['Thread-the-needle','Eagle arms','Puppy pose','Sphinx pose','Gentle neck release'] },
  { day: '04', title: 'Balance & core', focus: 'Stability · posture · control', pose: 'balance', alt: 'Athlete holding a balanced tree yoga pose', imageSrc: '/images/program-yoga-tree-pose.jpg', imageAlt: 'Athlete holding tree pose for balance', poses: ['Tree pose','Warrior III','Side plank variation','Boat pose','Supine rest'] },
  { day: '05', title: 'Lengthen the legs', focus: 'Hamstrings · calves · hips', pose: 'hamstring-fold', alt: 'Athlete stretching the hamstrings in a yoga pose', imageSrc: '/images/program-yoga-triangle.jpg', imageAlt: 'Athlete practicing triangle pose', poses: ['Pyramid pose','Wide-leg fold','Half split','Reclined hand-to-leg stretch','Legs-up-the-wall'] },
  { day: '06', title: 'Slow recovery flow', focus: 'Gentle movement · easy breathing', pose: 'restorative', alt: 'Athlete resting in a gentle restorative yoga pose', imageSrc: '/images/program-yoga-bound-angle.jpg', imageAlt: 'Athlete seated in bound angle pose', poses: ['Supported child’s pose','Cat–cow','Low lunge','Reclined butterfly','Box breathing'] },
  { day: '07', title: 'Full body reset', focus: 'Mobility · relaxation · reset', pose: 'savasana', alt: 'Athlete relaxing in a full-body yoga stretch', imageSrc: '/images/program-yoga-wall-legs.jpg', imageAlt: 'Athlete resting with legs elevated against a wall', poses: ['Sun salutation flow','Warrior sequence','Triangle pose','Seated forward fold','Savasana'] },
];

function exerciseList(exercises) {
  return `<ul class="program-exercise-list">${exercises.map(([name, dose]) => `<li><span>${name}</span><b>${dose}</b></li>`).join('')}</ul>`;
}

function yogaList(poses) {
  return `<ul class="program-exercise-list yoga-pose-list">${poses.map((pose, i) => `<li><span>${pose}</span><b>${String(i + 1).padStart(2, '0')}</b></li>`).join('')}</ul>`;
}

function dayCard(item, yoga = false) {
  const image = item.imageSrc ? `<img class="program-day-image" src="${item.imageSrc}" alt="${item.imageAlt}" loading="lazy">` : exerciseIllustrationSvg(item.pose, item.alt);
  return `<article class="program-day-card ${yoga ? 'yoga-day-card' : ''}">
    <div class="program-day-photo${item.imageSrc ? ' has-program-image' : ''}">${image}<span class="program-day-number">DAY ${item.day}</span><span class="program-photo-shade"></span></div>
    <div class="program-day-body"><div class="lb">${item.level || (yoga ? 'Yoga flow' : 'Training day')} <span class="program-meta-dot">·</span> ${item.focus}</div><h3 class="dp">${item.title}</h3>
    ${yoga ? yogaList(item.poses) : exerciseList(item.exercises)}
    </div>
  </article>`;
}

export function trainingProgramsPage() {
  return `<div class="training-programs-page">
    <section class="programs-intro w"><div class="lb">TRAIN WITH A PLAN</div><h1 class="dp">Build a week<br><em>that moves you.</em></h1><p>Choose a six-day strength split with a recovery day, or follow a gentle seven-day yoga plan. Scale the pace to your experience and leave room to recover.</p><nav class="program-plan-links" aria-label="Workout plans"><button class="b" type="button" data-program-toggle="strength-routine" aria-controls="strength-routine" aria-expanded="false">6-day strength split <span aria-hidden="true">↓</span></button><button class="b g" type="button" data-program-toggle="yoga-routine" aria-controls="yoga-routine" aria-expanded="false">7-day yoga plan <span aria-hidden="true">↓</span></button></nav><div class="program-safety-note"><span aria-hidden="true">✦</span> Start with a comfortable load, keep each rep controlled, and ask a coach to adjust anything that does not feel right.</div></section>
    <section class="w program-plan-section" id="strength-routine" hidden><div class="program-section-head"><div><div class="lb">SIX TRAINING DAYS · ONE RECOVERY DAY</div><h2 class="dp">The strength split</h2></div><span class="program-week-chip">7 day cycle</span></div><div class="program-days-grid">${strengthDays.map((item) => dayCard(item)).join('')}</div></section>
    <section class="w program-plan-section yoga-plan-section" id="yoga-routine" hidden><div class="program-section-head"><div><div class="lb">DAILY PRACTICE · YOUR OWN PACE</div><h2 class="dp">Seven days of yoga</h2><p>Short, balanced flows for mobility, balance, flexibility, and recovery.</p></div><span class="program-week-chip">7 gentle flows</span></div><div class="program-days-grid yoga-days-grid">${yogaDays.map((item) => dayCard(item, true)).join('')}</div></section>
  </div>`;
}
