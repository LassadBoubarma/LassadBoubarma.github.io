// Source revisions for the measured runs are linked in content.mjs.
const loadTest = `<div class="plate load-test">
  <div class="plate-title">Local load test</div>
  <dl>
    <div><dt>Requests</dt><dd>16,591</dd></div>
    <div><dt>Failed</dt><dd>6</dd></div>
    <div><dt>Pods</dt><dd>2 → 5</dd></div>
  </dl>
</div>`;

const workflow = `<div class="plate workflow">
  <div class="plate-title">Report workflow</div>
  <ol aria-label="Report workflow">
    <li><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="5" width="34" height="30" rx="2"/><path d="M3 13h34M3 21h34M3 28h34M14 13v22M26 13v22"/><path fill="currentColor" opacity=".25" d="M3 5h34v8H3z"/></svg>Excel</li>
    <li><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 6h34L24 21v11l-8 3V21Z"/><path d="M9 13h22"/></svg>Filter</li>
    <li><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 2h17l9 9v27H7zM24 2v10h9M13 19h14m-14 6h14m-14 6h8"/></svg>PDF</li>
  </ol>
</div>`;

// Local CPU search, 102 answerable questions. eval/results/ablation.json
const runs = [
  ['Keyword',75,11.892], ['Vector',65,17.151],
  ['Hybrid',86,25.629], ['Reranked',93,793.969]
];
const search = `<div class="plate search">
  <div class="plate-title">Local search · p95 latency</div>
  ${runs.slice(2).map(([label,,ms])=>`<div class="bar-row"><span>${label}</span>
    <span aria-hidden="true" class="track"><span style="width:${ms/800*100}%"></span></span>
    <b>${Number(ms.toFixed(1))} ms</b></div>`).join('')}
</div>`;

export const comparison = `<table class="comparison"><caption>Local search · 102 questions</caption>
  <thead><tr><th scope="col">Method</th><th scope="col">Recall@5</th><th scope="col">p95</th></tr></thead>
  <tbody>${runs.map(([label,hits,ms])=>`<tr><th scope="row">${label}</th><td>${(hits/102*100).toFixed(1)}%</td><td>${ms.toFixed(1)} ms</td></tr>`).join('')}</tbody></table>`;

const previews = {'cloudops-ai':loadTest,'ooredoo-dashboard':workflow};
export function illustration(p){
  if(p.id==='librarian-rag')return `${search}<figure class="app-preview"><a href="/assets/librarian.png" target="_blank" rel="noopener"><img src="/assets/librarian.png" alt="LibrarianRAG answering a pathlib question with the original documentation. Open full screenshot." width="1086" height="872" loading="lazy"></a><figcaption>Local interface · answer and cited passage</figcaption></figure>`;
  return previews[p.id]||'';
}

export function featuredCard(p){
  return `<article class="project-card study">
    <div class="study-copy"><div class="eyebrow">${p.type}</div>
    <h3>${p.title}</h3><p>${p.summary}</p>
    <div class="tools">${p.tags.slice(0,3).join(' · ')}</div>
    <div class="study-links"><a class="read" href="/projects/${p.id}/" aria-label="View project, ${p.title}">View project <span aria-hidden="true">→</span></a>
    <a class="source" href="${p.repo}" aria-label="GitHub, ${p.title}">GitHub <span aria-hidden="true">↗</span></a></div></div>
  </article>`;
}
