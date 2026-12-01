import { dictionary } from './translations.mjs';
import { visuals } from './toolkit.mjs';
import { stackDrawing } from './stack-art.mjs';
import { profile, experiences, education, certifications, languages, stack } from './data/portfolio.ts';

const esc = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const section = (id, title, body) => `<section class="section" id="${id}"><h2>${title}</h2>${body}</section>`;
const list = items => '<ul class="achievements">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
const marks = {
  Github: '<path fill="currentColor" transform="scale(1.5)" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/>',
  LinkedIn: '<rect width="24" height="24" rx="3" fill="#0a66c2"/><circle cx="5.4" cy="6" r="1.7" fill="white"/><path fill="white" d="M4 9h3v11H4zm5 0h3v1.5c1-2.5 8-3.2 8 3V20h-3v-6c0-3.4-4.8-3.2-4.8.3V20H9z"/>',
  Website: '<g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></g>',
  Git: '<rect x="3" y="3" width="18" height="18" rx="2" transform="rotate(45 12 12)" fill="#ef5037"/><g fill="white" stroke="white" stroke-width="1.5"><path d="m8 4 9 9M11 7v10" fill="none"/><circle cx="11" cy="8" r="1.4"/><circle cx="17" cy="13" r="1.4"/><circle cx="11" cy="17" r="1.4"/></g>',
  React: '<g fill="none" stroke="#087e9b" stroke-width="1.2"><ellipse cx="12" cy="12" rx="11" ry="4"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="2" fill="#087e9b"/>'
};
for (const [name, letters, color, ink] of [['JavaScript','JS','#f7df1e','#222'],['TypeScript','TS','#3178c6','white']]) {
  marks[name] = `<rect width="24" height="24" rx="2" fill="${color}"/><text x="22" y="21" text-anchor="end" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="${ink}">${letters}</text>`;
}
const icon = name => marks[name] ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${marks[name]}</svg>` : '';
function tags(items) {
  return '<ul class="tags">' + items.map(name => {
    const [caption, path] = visuals[name];
    const drawing = icon(name) || `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return `<li><span class="tile-icon">${drawing}</span><span><strong>${esc(name)}</strong><small>${esc(caption)}</small></span></li>`;
  }).join('') + '</ul>';
}
function hero() {
  return `<section class="hero" id="home"><div><p class="eyebrow">${profile.title}</p><h1><span class="name-word">Joharisoa</span> <br><span class="name-word"><em>Ratsirarson</em><i>.</i></span></h1>
  <p class="intro">${profile.intro}</p><p class="location">${profile.location}</p><div class="actions"><a class="button" href="#experience">Explore experience</a><button class="print" type="button">Print résumé</button></div></div>
  <figure class="pipeline"><figcaption>Delivery workflow</figcaption>${stackDrawing()}<ol>${[['Git','Version control'],['Jenkins','Build & test'],['Argo CD','Continuous delivery'],['Kubernetes','Production workloads']].map(([tool,task],index)=>`<li class="stage-${index + 1}"><strong>${tool}</strong><span>${esc(task)}</span></li>`).join('')}</ol></figure></section>`;
}

function career() {
  return section('experience','Experience',experiences.map(e=>`<article class="role"><div><p class="eyebrow">${e.period}</p><strong>${esc(e.company)}</strong></div><div><h3>${e.role}</h3><p>${esc(e.description)}</p>${e.details.length?list(e.details):''}</div></article>`).join(''));
}

const issuerMarks = {
  aws: '<text x="6" y="26" fill="white" font-family="Arial" font-size="23">aws</text><path d="M7 31q16 8 33-1m-6 0 6-1-2 5" fill="none" stroke="#ffad39" stroke-width="2"/>',
  fcc: '<path fill="white" d="M24 4c5 9-3 10 3 17 2-3 3-5 3-8 8 11 7 19-2 22 3-6-2-9-4-13 0 6-8 8-4 13-9-3-11-10-5-17 0 4 2 5 3 6-1-9 7-12 6-20z"/><path d="M11 9q-10 12 0 24m26-24q10 12 0 24" fill="none" stroke="white" stroke-width="2"/>',
  ets: '<text x="4" y="29" fill="white" font-family="Arial" font-weight="bold" font-style="italic" font-size="21">ETS</text>'
};

function certificateCards() {
  return '<div class="certificate-grid">' + certifications.map(c => `
    <article class="certificate">
      <div class="issuer"><svg viewBox="0 0 48 40" aria-hidden="true">${issuerMarks[c.mark]}</svg><span>${esc(c.issuer)}</span></div>
      <h3>${esc(c.name)}</h3><p>${esc(c.description)}</p>
      <time datetime="${c.issued}">Issued ${c.date}</time>
    </article>`).join('') + '</div>';
}
function languageList() {
  const rows = languages.map(({ name, proficiency }) =>
    `<div><dt>${esc(name)}</dt><dd>${esc(proficiency)}</dd></div>`
  );
  return `<dl class="language-list">${rows.join('')}</dl>`;
}

function qualifications() {
  return section('education','Education',education.map(([school,degree,dates])=>`<article class="role"><div><p class="eyebrow">${dates}</p><strong>${school}</strong></div><div><h3>${degree}</h3></div></article>`).join(''))+
    section('credentials','Certifications',certificateCards())+
    section('languages','Languages',languageList());
}

export function render() {
  const nav = [['experience','Experience'],['skills','Toolkit'],['education','Education'],['contact','Contact']];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${profile.name} | ${profile.title}</title><meta name="description" content="${esc(profile.intro)}"><link rel="stylesheet" href="./portfolio.css"><script defer src="./portfolio.js"></script></head><body>
  <a class="skip" href="#main">Skip to content</a><header id="page-top" tabindex="-1"><div class="wrap bar"><a class="brand" href="#home"><b>JR</b> Engineering portfolio</a><nav aria-label="Main navigation">${nav.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav><div class="preferences" hidden><div class="language-picker"><button type="button" class="language-trigger" aria-label="Language" aria-expanded="false" aria-controls="language-options"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span class="locale-code">EN</span><span class="caret" aria-hidden="true"></span></button><div class="language-options" id="language-options" hidden>${[['en','English'],['fr','Français'],['ja','日本語'],['mg','Malagasy']].map(([code,name])=>`<button type="button" data-locale="${code}" lang="${code}">${name}</button>`).join('')}</div></div><button type="button" class="theme-toggle" aria-label="Dark mode" title="Dark mode" role="switch" aria-checked="false"><span class="theme-thumb"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M20 15A8 8 0 0 1 9 4a8.6 8.6 0 1 0 11 11Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></g></svg></span></button></div></div></header>
  <main class="wrap" id="main">${hero()}
  ${section('about','Profile','<p class="profile">'+esc(profile.bio)+'</p>')}
  ${career()}
  ${section('skills','Technical toolkit','<div class="cards">'+Object.entries(stack).map(([category,items])=>`<article><h3>${esc(category)}</h3>${tags(items)}</article>`).join('')+'</div>')}
  ${qualifications()}
  </main><footer id="contact" class="wrap contact-footer"><div class="contact-main"><div>
  <h2>Get in touch</h2><p class="email"><a href="mailto:${profile.email}">${profile.email}</a></p></div>
  <address><span>Phone</span><a href="tel:${profile.phone}">${profile.phone}</a><span>Location</span>${profile.location}</address></div>
  <div class="contact-base"><div class="links"><a href="${profile.linkedin}">${icon('LinkedIn')} LinkedIn</a><a href="${profile.github}">${icon('Github')} Github</a></div></div></footer><a class="back-to-top" href="#page-top" aria-label="Back to top" title="Back to top"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14M12 20V8m-6 6 6-6 6 6"/></svg></a><script type="application/json" id="translations">${JSON.stringify(dictionary(experiences, education, certifications)).replaceAll('<','\u003c')}</script></body></html>`;
}





