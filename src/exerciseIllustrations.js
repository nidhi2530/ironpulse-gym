const scenes = {
  'dumbbell-press': '<path d="M284 152v102m0-70-48-34m48 34 48-34m-48 104-49 88m49-88 66 87"/><circle cx="284" cy="112" r="24"/><path class="accent" d="M232 137v-24m-12 0h24m116 0v-24m-12 0h24"/><path class="gear" d="M188 285h204m-165 0v23m128-23v23"/>',
  squat: '<path d="m310 145 15 89-52 42m52-42 72 20m-72-20-76 44m76-44 28 91"/><circle cx="304" cy="105" r="24"/><path class="accent" d="M228 147h154m-136-10v20m118-20v20"/><path class="gear" d="M214 331h184"/>',
  row: '<path d="m306 149 19 84-5 47m5-47 61 18m-61-18-58 42m58-42 32 74"/><circle cx="300" cy="108" r="24"/><path class="accent" d="M178 218h79m-79-18v36m156-21h64m-64-24v48"/><path class="gear" d="M178 248h66m-35 0v22m35-22v22"/>',
  'shoulder-press': '<path d="M310 148v93m0-64-49-65m49 65 51-65m-51 129-40 89m40-89 42 89"/><circle cx="310" cy="106" r="24"/><path class="accent" d="M245 82v-27m-12 0h24m117 0V28m-12 0h24"/><path class="gear" d="M239 78h14m-7-7v14m106-7h14m-7-7v14"/>',
  deadlift: '<path d="m311 150-46 68 41 30m-41-30-56 34m56-34 72 10m-72 20-29 84m29-84 67 81"/><circle cx="334" cy="112" r="24"/><path class="accent" d="M189 300h226m-190-15v30m154-30v30"/><path class="gear" d="M260 244h94"/>',
  'battle-ropes': '<path d="m313 151-6 92m-6-67-53 30m53-30 58 29m-52 38-44 83m44-83 58 83"/><circle cx="314" cy="109" r="24"/><path class="accent" d="M253 206c-23 12-28 29 0 41s23 28 0 40  -20 28 0 40m105-121c23 12 28 29 0 41s-23 28 0 40 20 28 0 40"/>',
  'yoga-rest': '<path d="M313 151v75m0-48-47 35m47-35 48 34m-48 14-61 41m61-41 68 43m-67-43 33 47"/><circle cx="313" cy="111" r="24"/><path class="gear" d="M185 290h224"/><path class="accent" d="M229 274q18-19 36 0m112 0q18-19 36 0"/>',
  'sun-flow': '<path d="M317 151v91m0-68-52-53m52 53 52-53m-52 121-55 69m55-69 62 67"/><circle cx="317" cy="108" r="24"/><path class="accent" d="M265 81 247 62m140 19 18-19"/><path class="gear" d="M210 321h205"/>',
  'hip-opener': '<path d="M308 159v72m0-48-52 32m52-32 51 33m-51 15-54 59m54-59 60 58m-114-58 110 0"/><circle cx="308" cy="116" r="24"/><path class="accent" d="M209 302q98 25 195 0"/><path class="gear" d="M192 329h232"/>',
  'chest-open': '<path d="M307 168v73m0-47-55-44m55 44 55-44m-55 91-66 39m66-39 73 37m-139 2 132 0"/><circle cx="307" cy="125" r="24"/><path class="accent" d="M221 282h27m116 0h27"/><path class="gear" d="M188 318h238"/>',
  balance: '<path d="M312 151v94m0-68-49 38m49-38 42 37m-42 31-41 76m41-76 39 42m-39-42 55-30"/><circle cx="312" cy="108" r="24"/><path class="accent" d="M351 215q38-45 72 0m-72 0q38 42 72 0"/><path class="gear" d="M205 334h210"/>',
  'hamstring-fold': '<path d="m307 154-31 77 46 28m-46-28-63 12m63-12 56 36m-56-36-43 73m99-35 49 34"/><circle cx="326" cy="113" r="24"/><path class="accent" d="M212 281h198"/><path class="gear" d="M197 322h225"/>',
  restorative: '<path d="m304 226 76 34m-76-34-64 29m64-29-24 57m24-57 53 61m-120-32 110 0"/><circle cx="285" cy="198" r="24"/><path class="accent" d="M204 293h203"/><path class="gear" d="M222 281h150"/>',
  savasana: '<path d="M257 245h126m-88 0-24 41m24-41 32 41m-70-41-36 0m162 0 30 0"/><circle cx="235" cy="245" r="22"/><path class="accent" d="M226 297q76 28 164 0"/><path class="gear" d="M202 318h226"/>',
};

export function exerciseIllustrationSvg(pose, label) {
  const figure = scenes[pose] || scenes.squat;
  return `<svg class="program-day-illustration" viewBox="0 0 640 360" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pose-glow-${pose}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff9a0a"/><stop offset="1" stop-color="#f42909"/></linearGradient></defs><rect width="640" height="360" rx="20" fill="#131313"/><circle cx="438" cy="173" r="128" fill="url(#pose-glow-${pose})" opacity=".93"/><circle cx="438" cy="173" r="150" fill="none" stroke="#ff4d32" stroke-width="2" stroke-dasharray="10 12" opacity=".75"/><g fill="none" stroke="#fff8f3" stroke-width="17" stroke-linecap="round" stroke-linejoin="round">${figure}</g></svg>`;
}
