const fs = require('fs');
const path = require('path');

const songs = [
  { id: 'i-choose-you-again',          title: 'I Choose You Again',          sub: 'Achtste single',  desc: 'Een liefdesliedje, dit keer in het Engels. Luister naar de achtste single van IRIS via irisduym.be.' },
  { id: 'dit-ben-ik',                   title: 'Dit ben ik',                   sub: 'Eerste single',   desc: 'Mijn eerste single. Een eerlijke muzikale kennismaking met wie ik ben. Luister nu via irisduym.be.' },
  { id: 'van-alle-mensen',              title: 'Van alle mensen',              sub: 'Tweede single',   desc: 'Van alle mensen koos ik jou. Luister naar de tweede single van IRIS via irisduym.be.' },
  { id: 'als-het-jou-niet-was-geweest', title: 'Als het jou niet was geweest', sub: 'Derde single',    desc: 'Een ode aan de mensen die ons vormen. De derde single van IRIS, nu te beluisteren.' },
  { id: 'jij-bent-mijn-thuis',         title: 'Jij bent mijn thuis',         sub: 'Single',          desc: 'Thuis is niet een plek. Thuis ben jij. Beluister de nieuwe single van IRIS.' },
  { id: 'mijn-hart-kent-de-weg',       title: 'Mijn hart kent de weg',       sub: 'Single',          desc: 'Zelfs als ik de weg kwijt ben, weet mijn hart de weg. Nieuwe single van IRIS.' },
  { id: 'als-jij-hier-niet-bent',      title: 'Als jij hier niet bent',      sub: 'Single',          desc: 'De stilte die je achterlaat als je er niet bent. Beluister de single van IRIS.' },
  { id: 'jij-bent-vrij',              title: 'Jij bent vrij',               sub: 'Zevende single',  desc: 'Over de moed om eindelijk jezelf te zijn. De zevende single van IRIS, nu te beluisteren.' },
];

const baseUrl = 'https://irisduym.be';

function makePage(song) {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${song.title} – IRIS | Verhalen in Muziek</title>
<meta name="description" content="${song.desc}"/>
<meta name="robots" content="noindex, follow"/>
<link rel="canonical" href="${baseUrl}/songs/${song.id}/"/>

<!-- Open Graph — Facebook leest dit VOOR de JS redirect -->
<meta property="og:type" content="music.song"/>
<meta property="og:title" content="${song.title} – IRIS"/>
<meta property="og:description" content="${song.desc}"/>
<meta property="og:image" content="${baseUrl}/assets/og/${song.id}.jpg"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:url" content="${baseUrl}/songs/${song.id}/"/>
<meta property="og:site_name" content="IRIS – Verhalen in Muziek"/>
<meta property="og:locale" content="nl_BE"/>

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${song.title} – IRIS"/>
<meta name="twitter:description" content="${song.desc}"/>
<meta name="twitter:image" content="${baseUrl}/assets/og/${song.id}.jpg"/>

<!-- JS redirect (Facebook's crawler voert dit NIET uit) -->
<script>window.location.replace('${baseUrl}/#${song.id}');</script>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{background:#0b0f24;color:#fdf1e2;font-family:Georgia,'Times New Roman',serif;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:2rem;position:relative;overflow:hidden;
    background-image:radial-gradient(1.6px 1.6px at 12% 14%,#fff 50%,transparent 52%),radial-gradient(1.2px 1.2px at 28% 32%,#fff 50%,transparent 52%),radial-gradient(1.8px 1.8px at 47% 9%,#ffe9c9 50%,transparent 52%),radial-gradient(1.2px 1.2px at 68% 24%,#fff 50%,transparent 52%),radial-gradient(1.6px 1.6px at 86% 12%,#ffe9c9 50%,transparent 52%),radial-gradient(1.2px 1.2px at 91% 62%,#fff 50%,transparent 52%),radial-gradient(1.4px 1.4px at 9% 78%,#ffe9c9 50%,transparent 52%),radial-gradient(1.2px 1.2px at 58% 88%,#fff 50%,transparent 52%),radial-gradient(ellipse 60% 50% at 50% 0%,rgba(120,90,200,.28),rgba(120,90,200,0) 70%),radial-gradient(ellipse 70% 45% at 50% 105%,rgba(243,188,120,.22),rgba(243,188,120,0) 70%),linear-gradient(180deg,#0b0f24 0%,#171434 100%);}
  .card{max-width:480px;text-align:center;position:relative;}
  .cover{display:block;width:min(240px,62vw);aspect-ratio:1;object-fit:cover;border-radius:1rem;margin:0 auto 1.8rem;box-shadow:0 0 80px rgba(243,188,120,.35),0 24px 50px rgba(0,0,0,.55);}
  .label{font-size:0.75rem;letter-spacing:0.25em;color:#f3bc78;font-family:sans-serif;font-weight:700;text-transform:uppercase;margin-bottom:0.6rem;}
  h1{font-size:2.6rem;line-height:1.12;margin-bottom:1rem;color:#fdf1e2;font-weight:400;}
  p{color:#cdbfd9;line-height:1.6;margin-bottom:2rem;}
  a{display:inline-block;background:#f3bc78;color:#1a1008;padding:0.85rem 2rem;border-radius:9999px;font-family:sans-serif;font-weight:700;font-size:0.85rem;letter-spacing:0.15em;text-transform:uppercase;text-decoration:none;box-shadow:0 0 40px rgba(243,188,120,.35);}
  a:hover{background:#ffd29a;}
</style>
</head>
<body>
<div class="card">
  <img class="cover" src="${baseUrl}/assets/${song.id}.webp" alt="" width="240" height="240"/>
  <p class="label">${song.sub} · IRIS</p>
  <h1>${song.title}</h1>
  <p>${song.desc}</p>
  <a href="${baseUrl}/#${song.id}">Beluister nu</a>
</div>
</body>
</html>`;
}

for (const song of songs) {
  const dir = path.join('songs', song.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), makePage(song), 'utf8');
  console.log(`Created: songs/${song.id}/index.html`);
}
console.log('All song pages done!');
