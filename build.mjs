import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { profile, projects } from './content.mjs';
import { featuredCard, illustration, comparison } from './featured.mjs';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const out = path.join(decodeURIComponent(root), 'dist');
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const logo = `<span class="brand-mark">L<span>B</span></span> <span class="brand-name">Lassaad Boubarma</span>`;
function header(active = 'home') {
  return `<header class="site-header"><a class="brand" href="/" title="Home">${logo}</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">Menu <span aria-hidden="true">+</span></button><nav id="primary-navigation" aria-label="Main navigation">${[['home','/','Home'],['projects','/#projects','Projects'],['about','/about/','About']].map(([id,url,label])=>`<a href="${url}" ${active===id?'aria-current="page"':''}>${label}</a>`).join('')}<button class="nav-contact copy-email" type="button" data-email="${profile.email}">Copy email</button></nav></header>`;
}
function card(item, compact = false) {
  const heading = compact ? 'h3' : 'h2';
  return `<a class="project-card ${compact?'compact':''}" href="/projects/${item.id}/"><div class="card-top"><span class="eyebrow">${item.type}</span></div><${heading}>${item.title}</${heading}><p>${item.summary}</p><div class="card-bottom"><div class="tags">${item.tags.slice(0,3).map(t=>`<span>${t}</span>`).join('')}</div><span class="text-link">View project</span></div></a>`;
}
function footer(){
  return `<footer class="site-footer"><a href="/" class="footer-name">Lassaad Boubarma</a>
    <div class="footer-links"><a href="mailto:${profile.email}">Email</a>${socials}<a href="${cv}" download>Download CV</a></div>
    <span class="footer-note">Tunisia · © ${new Date().getFullYear()}</span></footer>`;
}
const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#101819"/><path d="M18 14v36h29v-7H26V14Z" fill="#8ee8c3"/><path d="m35 13 14 14-14 14-4-5 9-9-9-9Z" fill="#ddede8"/></svg>`;
const origin='https://lassadboubarma.github.io';
const cv='/assets/Lassaad_Boubarma_CV.pdf';
const socials=`<a href="${profile.github}">GitHub</a><a href="${profile.linkedin}">LinkedIn</a>`;
function layout(title,description,active,main){return `<!doctype html><html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#091323"><title>${esc(title)} | Lassaad Boubarma</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(title)} | ${profile.name}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:image" content="${origin}/assets/facade.jpg"><meta property="og:image:alt" content="Teal light across an architectural façade"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(favicon)}"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&amp;family=Space+Grotesk:wght@400..700&amp;display=swap"><noscript><style>.copy-email,.project-tabs,.menu-toggle{display:none!important}.site-header{height:auto;flex-wrap:wrap;padding-block:18px}.site-header nav{display:flex;position:static;flex-direction:row;gap:0;padding:0}</style></noscript><script defer src="/assets/app.js"></script></head><body><a class="skip-link" href="#main">Skip to content</a>${header(active)}<main id="main">${main}</main>${footer()}<div class="email-toast" role="status" aria-live="polite"></div></body></html>`;}
function write(route,html){
 const url=origin+'/'+(route?route+'/':'');
 if(!route)html=html.replace('<link rel="stylesheet"', '<link rel="preload" as="image" href="/assets/facade-840.webp" media="(max-width: 840px)"><link rel="preload" as="image" href="/assets/facade-1920.webp" media="(min-width: 841px)"><link rel="stylesheet"');
 html=html.replace('</head>' ,`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"></head>`);
 const folder=path.join(out,route);fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),html);}

const hero=`<section class="hero"><div class="hero-art" aria-hidden="true"></div><div class="hero-content"><p class="eyebrow hero-eyebrow"><span class="tiny-line"></span>FINAL YEAR / MEDTECH · TUNISIA</p><h1>Lassaad<br><span>Boubarma.</span></h1><p class="hero-description"><strong>Software Engineering Student</strong><br>Backend, Cloud &amp; AI</p><div class="hero-actions"><a class="button primary" href="#projects">View projects</a><a class="button secondary" href="${cv}" download>Download CV</a></div><p class="availability">${profile.availability}</p><div class="socials">${socials}</div></div></section>`;
const categories=[{id:'university',index:'01',name:'University',label:'University',description:'University projects in AI, model evaluation and application development.'},{id:'professional',index:'02',name:'Professional',label:'Professional',description:'Internship projects and experience in development and testing.'},{id:'for-fun',index:'03',name:'Personal',label:'Personal',description:'Local infrastructure experiments and tools I use myself.'}];
const internship={id:'forvia-testing',category:'professional',type:'INTERNSHIP / SOFTWARE TESTING',title:'FORVIA Software Testing',fullTitle:'Software Testing at FORVIA',summary:'Automated testing and validation in an engineering environment.',description:'A three-week school internship at FORVIA Tunisia, focused on software testing and validation.',tags:['Selenium','C','Testing'],context:'FORVIA Tunisia · Three weeks',features:[['Automated tests','Wrote and executed software tests using Selenium.'],['Testing utilities','Built C-based utilities to support software validation.'],['Documented results','Analysed test outputs and documented the findings.']],contribution:'I wrote and executed automated tests, developed testing utilities in C and documented results.',flow:['Write tests','Execute & analyse','Document results']};
const allProjects=[...projects,internship];
const contact=`<section class="contact-section"><div><p class="eyebrow">LET’S CONNECT</p><h2>Open to the next<br><span>good challenge.</span></h2><p>Seeking a PFE internship starting in ${profile.startDate} for 4–6 months.</p></div><div class="contact-actions"><button class="button primary copy-email" type="button" data-email="${profile.email}">Copy email address</button><a class="button secondary" href="https://wa.me/21627201818" target="_blank" rel="noopener noreferrer">WhatsApp · +216 27 201 818</a><span class="copy-status" role="status" aria-live="polite"></span></div></section>`;
const placements=[
  ['ooredoo-dashboard','Ooredoo Tunisia','Software development intern','I built a React dashboard and Spring Boot API to search spreadsheets and export filtered results as PDFs.'],
  ['forvia-testing','FORVIA Tunisia','Software testing intern','I wrote automated Selenium tests, built testing utilities in C and documented the results.']
];
const experience=`<section class="section experience-section"><h2>Internships</h2>
  ${placements.map(([id,company,role,work])=>`<article class="placement">
    <div><h3><a href="/projects/${id}/">${company}<span aria-hidden="true"> ↗</span></a></h3><p>${role}</p></div>
    <p>${work}</p></article>`).join('')}</section>`;
const featuredIds = ['cloudops-ai', 'ooredoo-dashboard', 'librarian-rag'];
const homeGroups = [
  { id: 'featured', name: 'Featured', items: featuredIds.map(id => allProjects.find(project => project.id === id)) },
  ...categories.map(category => ({ ...category, items: allProjects.filter(project => project.category === category.id) }))
];
const home=`${hero}<section id="projects" class="section"><div class="project-head"><h2>Projects</h2><noscript>${categories.map(c=>`<a class="text-link" href="/${c.id}/">${c.name} projects</a>`).join(' · ')}</noscript><div class="project-tabs" role="group" aria-label="Project category">${homeGroups.map((c,i)=>`<button type="button" aria-controls="group-${c.id}" data-project-category="${c.id}" aria-pressed="${i===0}">${c.name}<span>${c.items.length}</span></button>`).join('')}</div></div>${homeGroups.map((c,i)=>`<div class="project-group" id="group-${c.id}" data-project-group="${c.id}" ${i?'hidden':''}><div class="project-gallery">${c.items.map(p=>c.id==='featured'?featuredCard(p):card(p,true)).join('')}</div>${c.id==="featured"?"":`<a class="text-link collection-link" href="/${c.id}/">All ${c.name.toLowerCase()} projects</a>`}</div>`).join('')}</section>${experience}<section class="section home-about"><h2>What I’m learning</h2><div><p>I’m in my final year at MedTech and expect to graduate in June 2027. I’m focusing on backend development and cloud infrastructure, and learning distributed systems.</p><a class="text-link" href="/about/">More about me</a></div></section>${contact}`;
write('',layout('Software Engineering Portfolio','Final-year software engineering student at MedTech in Tunisia. Backend, cloud and AI projects. '+profile.availability+'.','home',home));
for(const c of categories){
 const items=allProjects.filter(p=>p.category===c.id);
 const intro={university:'Coursework in AI, model evaluation and software development.',professional:'Experience gained through software development and testing internships.', 'for-fun':'A Kubernetes lab, a language notebook and a record of my travels.'}[c.id];
 write(c.id,layout(c.name,c.description,c.id,`<section class="page-intro"><a class="back-link" href="/">Home</a><div class="page-intro-line"><p class="eyebrow">PROJECT COLLECTION / ${c.index}</p><span class="eyebrow">${String(items.length).padStart(2,'0')} PROJECTS</span></div><h1>${c.name}</h1><p>${intro}</p></section><section class="section gallery-section" aria-label="${c.name} projects"><div class="project-gallery">${items.map(p=>card(p)).join('')}</div></section>${contact}`));
}
for(const p of allProjects){
 const c=categories.find(c=>c.id===p.category), related=allProjects.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,2);
 const detail=`<section class="page-intro detail-intro"><a class="back-link" href="/${p.category}/">All ${c.label.toLowerCase()} projects</a><p class="eyebrow">${p.type}</p><h1>${p.title}</h1><p>${p.summary}</p><div class="tags large-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></section><section class="section project-overview"><div class="overview-main"><h2>${p.fullTitle===p.title?"The project":p.fullTitle}</h2><p class="lead">${p.description}</p>${p.why?`<h3>Why I built it</h3><p>${p.why}</p>`:''}<h3>${['mariomind','sql-explanation-grader'].includes(p.id)?'Team project':'My contribution'}</h3><p>${p.contribution}</p>${p.result?`<div class="results"><h3>${p.id==='cloudops-ai'?'Local load test':'Evaluation'}</h3><p>${p.result}</p>${p.id==="librarian-rag"?comparison:""}${p.evidence?`<a class="text-link" href="${p.repo}${p.evidence}">${p.evidenceLabel}</a>`:''}</div>`:''}${p.note?`<p class="project-note">${p.note}</p>`:''}${p.lesson?`<h3>${p.id==='cloudops-ai'?'What I changed':p.id==='librarian-rag'?'The trade-off':'Design decision'}</h3><p>${p.lesson}</p>`:''}</div><aside class="project-facts"><div><span class="eyebrow">CONTEXT</span><p>${p.context}</p></div>${illustration(p)}${p.repo?`<a class="button secondary" href="${p.repo}" target="_blank" rel="noopener noreferrer">View source on GitHub</a>`:`<button class="button secondary copy-email" type="button" data-email="${profile.email}">Copy email to ask about this project</button>`}</aside></section><section class="section features-section"><h2>How it works</h2><div class="feature-grid">${p.features.map(([title,desc])=>`<article><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div></section><section class="section related-section"><div class="section-heading"><div><h2>More ${c.label.toLowerCase()} projects</h2></div><a class="text-link" href="/${c.id}/">View collection</a></div><div class="project-gallery">${related.map(x=>card(x,true)).join('')}</div></section>${contact}`;
 write('projects/'+p.id,layout(p.title,p.description,p.category,detail));
}
const languageSection=`<section class="section language-section"><p class="eyebrow">COMMUNICATION</p><h2>Languages</h2>
 <div class="language-grid">${['English','French','Arabic','German'].map(name=>{
   const level=name==='German'?1:6;
   const label=level===1?'A1 · Beginner':'Full proficiency';
   return `<article class="language-item"><div><h3>${name}</h3><span>${label}</span></div>
     <div class="language-meter" role="meter" aria-label="${name} proficiency" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${level}" aria-valuetext="${label}">
       ${Array.from({length:6},(_,i)=>`<span class="${i<level?'filled':''}"></span>`).join('')}
     </div></article>`;
 }).join('')}</div></section>`;
const skillLinks={'Spring Boot':'ooredoo-dashboard','Kubernetes (kind)':'cloudops-ai',Selenium:'forvia-testing',Ollama:'librarian-rag','React Native':'workhive',Python:'document-intelligence'};
const about=`<section class="page-intro about-intro"><a class="back-link" href="/">Home</a><p class="eyebrow">ABOUT ME</p><h1>Hi, I’m <span>Lassaad.</span></h1><p>I’m a final-year software engineering student at MedTech, South Mediterranean University in Tunisia. I expect to graduate in June 2027.</p></section>
<section class="section about-grid"><div><p class="eyebrow">MY DIRECTION</p><h2>Backend engineering<br>&amp; cloud infrastructure</h2></div><div class="about-story"><p>I like finding out why software slows down and how it behaves under pressure. In my <a class="inline-link" href="/projects/cloudops-ai/">Kubernetes lab</a>, I deliberately crashed a container while requests were coming in and watched what happened to the service.</p><p>I’m developing my skills in backend engineering and distributed systems. Working with local language models has made me curious about AI infrastructure, especially how teams serve models and reduce inference time.</p><a class="button secondary" href="${cv}" download>Download CV</a></div></section>
${experience}<section class="section skill-section"><h2>Technical skills</h2><div class="skill-grid">${[
 ['Programming languages','Java · Python · C · JavaScript · SQL'],
 ['Backend and databases','Spring Boot · FastAPI · SQLite · Firebase · Supabase'],
 ['Cloud and infrastructure','Docker · Kubernetes (kind) · Helm · Prometheus · Grafana'],
 ['AI and machine learning','Ollama · SentenceTransformers · PyTorch · Retrieval-augmented generation'],
 ['Testing and development tools','pytest · Selenium · k6 · Git · Postman'],
 ['Frontend development','React · React Native · Tailwind CSS · Streamlit']
].map(([t,s])=>`<div><h3>${t}</h3><p>${s.split(' · ').map(skill=>skillLinks[skill]?`<a class="inline-link" href="/projects/${skillLinks[skill]}/">${skill}</a>`:skill).join(' · ')}</p></div>`).join('')}</div></section>${languageSection}${contact}`;
write('about',layout('About','Final-year MedTech student in Tunisia. Internships at Ooredoo Tunisia and FORVIA, technical skills and interests in backend and cloud engineering.','about',about));
fs.writeFileSync(path.join(out,'404.html'),layout('Page not found','This page could not be found.','',`<section class="page-intro"><p class="eyebrow">404 / PAGE NOT FOUND</p><h1>A different path.</h1><p>The page you are looking for is not here.</p><a class="button primary" href="/">Return to portfolio</a></section>`).replace('</head>','<meta name="robots" content="noindex"></head>'));
// Fingerprinted filenames keep browser/CDN caches from mixing releases.
const assets=path.join(out,'assets');
const digest=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12);
const image=fs.readFileSync(path.join(assets,'facade.jpg'));
const imageName=`facade.${digest(image)}.jpg`;
fs.writeFileSync(path.join(assets,imageName),image);
const css=fs.readFileSync(path.join(assets,'style.css'),'utf8').replaceAll('/assets/facade.jpg',`/assets/${imageName}`);
const cssName=`style.${digest(css)}.css`;
fs.writeFileSync(path.join(assets,cssName),css);
const js=fs.readFileSync(path.join(assets,'app.js'));
const jsName=`app.${digest(js)}.js`;
fs.writeFileSync(path.join(assets,jsName),js);
function fingerprintPages(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())fingerprintPages(file);else if(entry.name.endsWith('.html')){const html=fs.readFileSync(file,'utf8').replaceAll('/assets/facade.jpg',`/assets/${imageName}`).replaceAll('/assets/style.css',`/assets/${cssName}`).replaceAll('/assets/app.js',`/assets/${jsName}`);fs.writeFileSync(file,html);}}}
fingerprintPages(out);
console.log(`Portfolio generated with versioned assets: ${cssName}, ${jsName}, ${imageName}`);
