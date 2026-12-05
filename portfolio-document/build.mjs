import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import c from './content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const e = value => String(value).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const link = (url, label) => `<a href="${e(url)}">${e(label)}</a>`;
const para = (text, cls='') => `<p${cls ? ` class="${cls}"` : ''}>${e(text)}</p>`;
const section = (title, body, cls='block') => `<section class="${cls}"><h3 class="section-label">${e(title)}</h3>${body}</section>`;
const image = (src, alt, cls='') => `<img src="assets/${e(src)}" alt="${e(alt)}"${cls ? ` class="${cls}"` : ''}>`;
const caption = text => para(text,'caption');
const title = (name, subtitle, scope) => `<div class="page-title"><h2>${e(name)}</h2>${subtitle ? para(subtitle,'subtitle') : ''}${scope ? para(scope,'scope') : ''}</div>`;
const repo = (url, label='View repository') => `<p class="repository">${link(url, `${label} ↗`)} <span class="muted"> · ${e(url.replace('https://',''))}</span></p>`;
const metrics = items => `<div class="metrics">${items.map(m=>`<div class="metric"><strong>${e(m.value)}</strong><span>${e(m.label)}</span></div>`).join('')}</div>`;
const node = (a,b='',dark=false) => `<div class="flow-node${dark ? ' dark' : ''}"><strong>${e(a)}</strong>${b?`<span>${e(b)}</span>`:''}</div>`;
const arrow = '<span class="flow-arrow" aria-hidden="true">→</span>';
const row = nodes => `<div class="flow-row">${nodes.join(arrow)}</div>`;
const contacts = () => `<div class="links">${link(`mailto:${c.profile.email}`,c.profile.email)} · ${link(c.profile.linkedin,'LinkedIn')} · ${link(c.profile.github,'GitHub')} · ${link(c.profile.medium,'Medium')}</div><p class="web-address">${link(c.profile.website,c.profile.website)}</p>`;
const pages=[];
function page(label,body){const n=pages.length+1;pages.push(`<article class="page page-${n}" aria-label="Page ${n}: ${e(label)}"><header class="page-header"><span>MIH / AI ENGINEERING PORTFOLIO</span><span>${e(label.toUpperCase())}</span></header><main class="page-content">${body}</main><footer class="footer"><span>Mohamad Ikhsan Haidar · ${e(c.meta.edition)}</span><span>${String(n).padStart(2,'0')} / 07</span></footer></article>`);}

page('Profile & selected work',`
  <div class="profile-top"><div><h1>Mohamad Ikhsan<br>Haidar<span style="color:var(--green)">.</span></h1>${para(c.profile.positioning,'positioning')}</div>${image('portrait.jpg','Mohamad Ikhsan Haidar, original profile photograph','portrait')}</div>
  ${para(c.profile.introduction,'lead profile-intro')}
  ${section('Selected work',`<div class="selected-work">${c.profile.selected.map(p=>`<article class="selected-item"><div><p class="eyebrow">${e(p.category)}</p><h3>${e(p.name)}</h3>${para(p.text)}</div><span class="page-ref">${e(p.page)}<br><span class="small">PAGES</span></span></article>`).join('')}</div>`,'profile-section')}
  <section class="profile-section profile-education"><div><h3 class="section-label">Education</h3>${para(c.profile.education)}${para(c.profile.graduation)}<p class="gpa">GPA ${e(c.profile.gpa)}</p></div><div><h3 class="section-label">Continuing development</h3>${para(c.profile.program)}${para(c.profile.programStatus,'muted')}</div></section>
  <section class="contact-strip"><h3 class="section-label">Open to opportunities</h3>${para(c.profile.availability)}${contacts()}</section>
`);
page('01 / SupportOps AI',`
  ${title(c.support.title,c.support.subtitle,c.support.scope)}
  <div class="two-cols"><section><h3 class="section-label">Problem</h3>${para(c.support.problem)}</section><section><h3 class="section-label">My contribution</h3>${para(c.support.contribution)}</section></div>
  <figure class="block">${image(c.support.screenshot,'Actual SupportOps AI role-based demo entry screen','support-shot')}${caption(c.support.caption)}</figure>
  <p class="stack">${e(c.support.stack)}</p>
  ${section(c.support.architectureTitle,`<div class="flow"><p class="flow-label">ASSISTIVE PATH</p>${row([node('React UI','Customer / agent'),node('FastAPI','Role checks',true),node('Classify / retrieve','TF-IDF'),node('Draft / review','Ollama or fallback')])}<p class="flow-label">SENSITIVE-ACTION PATH</p>${row([node('Agent proposal','Cancellation'),node('Admin approval','Parameters bound',true),node('State recheck','Version / status'),node('Transaction','Order + audit')])}</div>${caption(c.support.architectureCaption)}`)}
  ${repo(c.support.repo)}${para(c.support.evidence,'evidence')}
`);
page('01 / Evidence & engineering decisions',`
  ${title('SupportOps AI','Evaluate each layer separately.','Recorded audit results · 16 September 2026 · Synthetic data')}
  <table class="eval-table"><thead><tr><th>Layer</th><th>Recorded result and evaluation context</th></tr></thead><tbody>${c.support.evaluation.map(r=>`<tr><td>${e(r.layer)}</td><td><p class="eval-result">${e(r.result)}</p><p class="eval-context">${e(r.context)}</p></td></tr>`).join('')}</tbody></table>
  <div class="two-cols block decisions">${c.support.decisions.map(d=>`<section><h3>${e(d.title)}</h3>${para(d.text)}</section>`).join('')}</div>
  <section class="callout block"><h3>${e(c.support.challengeTitle)}</h3>${para(c.support.challenge)}</section>
  ${section('Limitations & next improvement',para(c.support.limitation,'limitation'))}
  ${repo(c.support.auditUrl,'Read the recorded audit')}
`);
page('02 / HR Policy RAG Assistant',`
  ${title(c.hr.title,c.hr.subtitle,c.hr.scope)}${para(c.hr.problem)}
  <div class="flow tight">${row([node('Markdown policies','Heading-aware chunks'),node('EmbeddingGemma','768-dimensional vectors'),node('Qdrant','Top-3 / score ≥ 0.50'),node('Ollama / Qwen 2.5','Answer + source references',true)])}</div>
  <figure class="hr-figure tight">${image(c.hr.screenshot,'Actual source drawer with document IDs, chunk IDs, and similarity scores')}${caption(c.hr.caption)}</figure>
  <div class="two-cols tight hr-copy"><section><h3>My contribution</h3>${para(c.hr.contribution)}</section><section><h3>Design decision</h3>${para(c.hr.decision)}</section></div>
  <section class="tight">${metrics(c.hr.metrics)}${para(c.hr.evaluation,'limitation tight')}</section>
  ${para(c.hr.limitation,'limitation tight')}${repo(c.hr.repo)}${para(c.hr.evidence,'evidence')}
`);
page('03 / AgriScan AI',`
  ${title(c.agri.title,c.agri.subtitle,c.agri.scope)}${para(c.agri.problem)}
  ${section('My contribution',para(c.agri.contribution),'tight')}
  <div class="agri-layout block"><figure>${image(c.agri.screenshot,'AgriScan leaf-image upload and environmental inputs')}${caption(c.agri.caption)}</figure><section><h3>Hybrid approach</h3>${para(c.agri.approach)}<div class="formula"><strong>CONFIDENCE FUSION</strong>0.75 × CNN confidence<br>+ 0.25 × expert confidence</div><h3>Design consideration</h3>${para(c.agri.decision)}${para(c.agri.classes,'classes')}</section></div>
  <section class="block">${metrics(c.agri.metrics)}${para(c.agri.evaluation,'limitation tight')}</section>
  ${para(c.agri.improvement,'limitation tight')}${repo(c.agri.repo)}${para(c.agri.evidence,'evidence')}
`);
page('Additional engineering projects',`
  ${title('Beyond the core case studies','Computer vision, web integration, and ML workflows.')}
  <div>${c.additional.map(p=>`<section class="additional-card"><p class="eyebrow">${e(p.category)}</p><h3>${e(p.title)}</h3>${p.subtitle?para(p.subtitle,'project-subtitle'):''}<div class="additional-layout no-image"><div class="additional-copy"><p><strong>Problem.</strong> ${e(p.problem)}</p><p><strong>My contribution.</strong> ${e(p.contribution)}</p><p><strong>Approach.</strong> ${e(p.approach)}</p></div></div><p class="additional-evidence"><strong>Evidence & limits.</strong> ${e(p.evidence)}</p>${p.link?repo(p.link,p.linkLabel):para(p.linkLabel,'evidence')}</section>`).join('')}</div>
`);
page('Research, leadership & contact',`
  ${title(c.research.title)}
  <section class="publication"><p class="eyebrow">${e(c.research.publicationRole)}</p><h3 lang="id">${e(c.research.publicationTitle)}</h3>${para(c.research.publicationDescription)}${para(c.research.publicationStatus,'publication-meta')}<p class="repository">${link(c.research.article,'Read journal article ↗')} · ${link(c.research.doi,'DOI: 10.58602/chain.v4i4.343')}</p></section>
  ${section('Leadership & communication',`<div class="leadership">${c.research.leadership.map(x=>`<article><div class="date">${e(x.date)}</div><div><h4>${e(x.role)}</h4>${para(x.organization,'organization')}${para(x.text)}</div></article>`).join('')}</div>`)}
  ${section('Capabilities demonstrated through the work',`<div class="three-cols abilities">${c.research.abilities.map(x=>`<div><h4>${e(x.title)}</h4>${para(x.text)}</div>`).join('')}</div>`)}
  <section class="final-contact"><h3>Let’s build something useful.</h3>${para(c.profile.availability)}${para(c.profile.arrangements)}${contacts()}</section>
`);

const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="author" content="${e(c.profile.name)}"><title>${e(c.meta.title)}</title><link rel="stylesheet" href="print.css"></head><body>${pages.join('\n')}</body></html>`;
await mkdir(resolve(root,'verification'),{recursive:true});
await writeFile(resolve(root,'portfolio.html'),html);
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true});
try {
  const page=await browser.newPage({viewport:{width:1000,height:1200},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.route(/^https?:/, route=>route.abort());
  await page.goto(pathToFileURL(resolve(root,'portfolio.html')).href,{waitUntil:'load'});
  await page.emulateMedia({media:'print'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));});
  const checks=await page.evaluate(()=>{
    const pageRects=[...document.querySelectorAll('.page')].map((sheet,index)=>{
      const body=sheet.querySelector('.page-content').getBoundingClientRect(),foot=sheet.querySelector('.footer').getBoundingClientRect();
      const overflow=[...sheet.querySelectorAll('p,h1,h2,h3,h4,td,div')].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2).map(el=>el.className||el.tagName);
      return{page:index+1,footerGapPx:Math.round(foot.top-body.bottom),overflow,contentHeightPx:Math.round(body.height)};
    });
    return{pageRects,images:[...document.images].map(img=>({src:img.getAttribute('src'),loaded:img.naturalWidth>0})),fontsLoaded:document.fonts.check('11pt DM'),links:[...document.querySelectorAll('a')].map(a=>a.href)};
  });
  await writeFile(resolve(root,'verification/layout.json'),JSON.stringify({...checks,consoleErrors:errors},null,2));
  for(const result of checks.pageRects) console.log(`Page ${result.page}: footer clearance ${result.footerGapPx}px; horizontal issues ${result.overflow.length}`);
  if(checks.pageRects.some(p=>p.footerGapPx<8||p.overflow.length)||errors.length||checks.images.some(i=>!i.loaded)) throw new Error('Layout verification failed; see verification/layout.json.');
  await page.pdf({path:resolve(root,c.meta.filename),format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false,tagged:true,outline:true});
  // These are HTML previews. Actual PDF raster previews are produced separately.
  for(let i=0;i<7;i++)await page.locator('.page').nth(i).screenshot({path:resolve(root,`verification/html-page-${i+1}.png`)});
  console.log(`Generated ${c.meta.filename}`);
} finally {await browser.close();}
