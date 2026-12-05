import {mkdir,cp,writeFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {person as me,topics,papers,projects,notes,education,experience,distinctions,presentations,skillGroups,groupOf} from '../data/portfolio.mjs';
import {makePlate,projectArt,plateSlice} from './atlas-art.mjs';
import {lens,mark} from './lens.mjs';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..'), OUT=join(ROOT,'dist');
await mkdir(OUT,{recursive:true});await cp(join(ROOT,'site'),OUT,{recursive:true});
async function write(path,value){const file=join(OUT,path);await mkdir(dirname(file),{recursive:true});await writeFile(file,value);}
await write('media/mark.svg',mark.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
for(const project of projects)await write('media/project-'+project.art+'.svg',projectArt(project.art));
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const df=new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
const when=d=>df.format(new Date(d+'-15T12:00Z'));
const review=new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(me.reviewed+'T12:00Z'));
const url=p=>p.url||'https://doi.org/'+p.doi;
const a=(href,label,cls='')=>`<a href="${e(href)}"${cls?' class="'+e(cls)+'"':''}>${e(label)}</a>`;
const cvDownload=(base='',cls='btn')=>`<a class="${cls}" download="Farhan_Noor_Dehan_CV.pdf" href="${base}${me.cvFile}">${ico('download')} Download CV (PDF)</a>`;
const secLinks=[['research','Research'],['papers','Publications'],['notes','Field notes'],['about','Background']];
const paperlink=(p,base)=>base+'publication/'+p.id+'/index.html';
const projectlink=(p,base)=>base+'project/'+p.id+'/index.html';
const citation=p=>`${p.authors.join('; ')}. ${p.title}. ${p.venue}, ${p.citeYear||p.date.slice(0,4)}. ${p.type}. ${p.doi?'https://doi.org/'+p.doi:p.url}`;
const auth=p=>p.authors.map(x=>x==='Farhan Dehan'||x===me.name?`<strong>${e(x)}</strong>`:e(x)).join(', ');
const status=(p)=>`<span class="status ${groupOf(p)==='preprint'?'pre':groupOf(p)==='accepted'?'accepted':p.type.startsWith('Poster')?'poster':''}">${e(p.type)}</span>`;
const sourceLabel=p=>p.sourceLabel||(p.type==='Preprint'?'Read preprint':'Publication record');
const icons={
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  book:'<path d="M3 5c3-1 6 0 9 2 3-2 6-3 9-2v13c-4-.8-6-.4-9 2-3-2.4-5-2.8-9-2zM12 7v13"/>',
  notes:'<path d="M5 3h11l3 3v15H5zM8 10h8M8 14h8"/>',
  talk:'<path d="M4 4h16v12H9l-5 4zM8 8h8M8 11h5"/>',
  chat:'<path d="M4 6h16v11h-9l-5 4v-4H4zM8 10h8M8 13h5"/>',
  mesh:'<path d="m4 16 4-9 8-2 4 11-9 4zM4 16l12-11M8 7l3 13 9-4"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  sliders:'<path d="M4 7h4m5 0h7M4 17h9m4 0h3"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4H4v12h4"/>',
  print:'<path d="M7 8V3h10v5M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7z"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>'
};
function ico(id){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]||''}</svg>`;}
function titleBlock(over,title,sub=''){return `<div class="section-heading"><p class="eyebrow">${e(over)}</p><h2>${e(title)}</h2>${sub?`<p class="intro">${e(sub)}</p>`:''}</div>`;}
const schema={ '@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@type':'Person',name:me.name,alternateName:me.bangla,url:me.url,jobTitle:me.role,affiliation:{'@type':'CollegeOrUniversity',name:me.university},sameAs:Object.values(me.profiles)}};
const routeSet=new Set();
function shell({path='',title=me.name+' | Research portfolio',desc='Farhan Noor Dehan studies how machine learning reads protein structures and human language. Research, publications, and conference notes.',main,cls='',meta='',home=false}){
  const b='../'.repeat(path.split('/').filter(Boolean).length),root=home?'':b+'index.html', homeUrl=root||'#top';
  routeSet.add(path);meta+='<link rel="alternate" type="application/rss+xml" title="Research updates" href="'+b+'index.xml">';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fbfcff"><title>${e(title)}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${e(me.url+path)}"><link rel="icon" href="${b}media/mark.svg" type="image/svg+xml"><meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${e(me.url+path)}"><meta property="og:image" content="${e(me.url)}media/farhan-dehan.jpg"><meta property="og:image:alt" content="Portrait of Farhan Noor Dehan"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="${b}style.css"><script defer src="${b}app.js"></script>${home?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':''}${meta}</head>
<body class="${cls}" id="top"><a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="wrap navrow"><a class="brand" href="${homeUrl}" aria-label="Farhan Dehan, home">${mark}<span>Farhan Dehan</span></a>
<button class="nav-toggle js-only" type="button" aria-controls="primary-nav" aria-expanded="false">${ico('menu')} Menu</button>
<nav id="primary-nav" aria-label="Main navigation">${secLinks.map(([id,label])=>a(root+'#'+id,label)).join('')}${a(b+'cv/index.html','CV')}<a class="nav-contact" href="${root}#contact">${ico('mail')} Contact</a></nav></div></header>
<main id="main">${main}</main>
<footer class="foot"><div class="wrap footrow"><a href="${homeUrl}" class="footid">${mark}<span>${e(me.name)}</span></a><span>Content reviewed <time datetime="${me.reviewed}">${review}</time></span><a href="#top">Back to top</a></div></footer><p id="feedback" class="sr-only" role="status" aria-live="polite"></p></body></html>`;
}
async function page(opts){await write((opts.path||'')+'index.html',shell(opts));}
function hero(){return `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">
<p class="eyebrow hero-kicker"><span class="kicker-rule"></span> Computer science / Research portfolio</p>
<h1>Farhan Noor<br><em>Dehan</em><span class="name-period" aria-hidden="true">.</span></h1><p class="bangla" lang="bn">${e(me.bangla)}</p>
<p class="hero-lede">I study what a model can—and can’t—read from <strong>a protein density map</strong> or <strong>a sentence in context.</strong></p>
<div class="identity"><img src="media/farhan-dehan.jpg" alt="" width="52" height="52"><div><strong>${e(me.role)} · ${e(me.university)}</strong><span>${e(me.lab)} · ${e(me.place)}</span></div></div>
<div class="actions"><a class="btn primary" href="#research">Explore my research</a>${cvDownload()}</div>
<div class="hero-profiles" aria-label="Research profiles">${['Google Scholar','LinkedIn','GitHub'].map(k=>a(me.profiles[k],k)).join('<span aria-hidden="true">·</span>')}</div>
</div>${lens(makePlate(),Array.from({length:9},(_,i)=>plateSlice(i*12.5)))}</div></section>`;}
function latest(){const p=papers[0];return `<aside class="latest"><div class="wrap latest-row"><span class="latest-label"><span class="tiny-diamond"></span> Latest work</span><time datetime="${p.date}">${when(p.date)}</time><a href="${paperlink(p,'')}">${e(p.featureTitle||p.title)}</a>${status(p)}</div></aside>`;}

function research(base='',solo=false){return `<section class="section research" id="research"><span class="anchor" id="projects"></span><div class="wrap">${titleBlock('Research directions','Questions I work on','Four projects, from a single protein sheet to the meaning of a sentence. Open a project for the method and its papers.')}
<div class="project-grid">${projects.map(p=>`<article class="project ${p.art}"><div class="project-art"><img loading="lazy" width="360" height="145" src="${base}media/project-${p.art}.svg" alt=""></div><div class="project-info"><div class="project-top"><span class="topic-tag">${e(p.label)}</span></div><h3><a href="${projectlink(p,base)}">${e(p.title)}</a></h3><p>${e(p.lead)}</p><a class="textlink" href="${projectlink(p,base)}" aria-label="Explore project: ${e(p.title)}">Explore project</a></div></article>`).join('')}</div></div></section>`;}
function bibliography(base='',standalone=false){return `<section id="papers" class="section bibliography"><div class="wrap">
${titleBlock('Publication index','Papers & preprints','Search by title, author, venue, or year. Each record identifies whether the work is published, accepted, or a preprint.')}
<div class="pub-tools js-only"><label class="search">${ico('search')}<span class="sr-only">Search publications</span><input type="search" placeholder="Search publications…" autocomplete="off" id="pub-search"></label><div class="filter-group" role="group" aria-label="Filter publications by topic">${[['all','All topics'],...Object.entries(topics)].map(([v,t])=>`<button type="button" data-topic="${v}" aria-pressed="${v==='all'}">${e(t)}</button>`).join('')}</div></div>
<div class="result-line"><span id="pub-count" aria-live="polite">${papers.length} records</span>${a(me.profiles['Google Scholar'],'Google Scholar','textlink')}</div>
<div class="pub-list">${papers.map(p=>`<article class="pub" data-paper data-theme="${p.topic}" data-search="${e([p.title,p.authors.join(' '),p.date,p.citeYear||'',p.venue,p.type,topics[p.topic],p.doi||''].join(' '))}"><div class="pub-meta"><time datetime="${p.date}">${when(p.date)}</time>${status(p)}</div><div class="pub-main"><p class="pub-venue">${e(p.venue)}</p><h3><a href="${paperlink(p,base)}">${e(p.title)}</a></h3><details><summary>Summary &amp; citation</summary><p>${e(p.summary)}</p><p class="authors">${auth(p)}</p><div class="record-actions">${a(url(p),sourceLabel(p),'textlink')}${copy(p)}</div></details></div></article>`).join('')}</div>
<div class="empty" id="pub-empty" hidden><strong>No matching records.</strong><p>Try a different keyword or choose another topic.</p><button class="btn" id="pub-reset" type="button">Reset filters</button></div>
<button class="btn pub-more js-only" id="pub-more" type="button" hidden>Show all records</button></div></section>`;}
function copy(p){return `<button type="button" class="copy js-only" data-copy="${e(citation(p))}">${ico('copy')} Copy citation</button>`;}
function fieldnotes(){return `<section id="notes" class="section notes"><div class="wrap">${titleBlock('From the field','Talks & field notes','Short, first-person conference updates I’ve shared on LinkedIn.')}
<div class="notes-list">${notes.map((n,i)=>`<article class="note"><div class="note-prefix">${ico(i===2?'notes':'talk')}<time datetime="${n.date}">${when(n.date)}</time></div><div><p class="pub-venue">${e(n.venue)} <span> / </span> ${e(n.tag)}</p><h3>${e(n.title)}</h3><p>${e(n.text)}</p></div><a href="${e(n.url)}" class="textlink" aria-label="Read the LinkedIn post: ${e(n.title)}">Read on LinkedIn</a></article>`).join('')}</div></div></section>`;}
function timeline(items){return `<ol class="timeline">${items.map(([years,title,org,body])=>`<li><span class="when">${e(years)}</span><div><strong>${e(title)}</strong><span>${e(org)}</span><p>${e(body)}</p></div></li>`).join('')}</ol>`;}
function profile(base=''){return `<section id="about" class="section background"><div class="wrap about-grid"><div><div class="portrait"><img src="${base}media/farhan-dehan.jpg" alt="Farhan Noor Dehan outdoors, with a lake behind him at sunset" width="1309" height="751" loading="lazy"></div><p class="location">${ico('pin')} ${e(me.place)} · USA</p></div><div>${titleBlock('Background','From Dhaka to Statesboro')}
<p class="bio-copy">I started with Bangla text classification at Independent University, Bangladesh. Today I’m a thesis-track M.S. student at Georgia Southern, where I work with ${e(me.advisor)} in the ${e(me.lab)}.</p>
<p class="bio-copy">In both settings, I’m interested in what justifies an interpretation: the words around a mention, or the density around a fitted sheet.</p>
<p class="sub-label">Education</p>${timeline(education)}<div class="actions">${a(base+'experience/index.html','Experience & honors','textlink')}${a(base+'uploads/thesis.pdf','Undergraduate thesis (PDF)','textlink')}</div></div></div></section>`;}
function contact(){return `<section id="contact" class="contact"><div class="wrap contact-grid"><div><p class="eyebrow">Contact & profiles</p><h2>Let’s compare notes.</h2><p>Have a question about a paper, a dataset, or a possible collaboration? Email is the best way to reach me.</p><a class="contact-mail" href="mailto:${e(me.email)}">${ico('mail')}${e(me.email)}</a></div><div class="profile-links" aria-label="Academic and social profiles">${Object.entries(me.profiles).map(([label,href])=>a(href,label)).join('')}</div></div></section>`;}
await page({home:true,main:hero()+latest()+research()+bibliography()+fieldnotes()+profile()+contact()});
function detailTop(base,back,label){return `<div class="crumb">${a(base+'index.html','Home')}<span>/</span>${a(base+'index.html#'+back,label)}</div>`;}
for(const p of papers){
  const bibKind=groupOf(p)!=='published'?'misc':p.type==='Journal article'?'article':/paper$/i.test(p.type)?'inproceedings':'misc';
  const venueKey=bibKind==='article'?'journal':bibKind==='inproceedings'?'booktitle':'howpublished';
  const bib='@'+bibKind+'{'+p.id+',\n  '+Object.entries({title:'{'+p.title+'}',author:p.authors.join(' and '),year:p.citeYear||p.date.slice(0,4),[venueKey]:p.venue,...(p.doi?{doi:p.doi}:{}),url:url(p),note:p.type}).map(([k,v])=>k+' = {'+v+'}').join(',\n  ')+'\n}\n';
  await write('publication/'+p.id+'/cite.bib',bib);
  const base='../../', meta=`<meta name="citation_title" content="${e(p.title)}">${p.authors.map(n=>`<meta name="citation_author" content="${e(n)}">`).join('')}${groupOf(p)==='accepted'?'':`<meta name="citation_publication_date" content="${p.date.replace('-','/')}">`}${p.doi?`<meta name="citation_doi" content="${e(p.doi)}">`:''}`;
  await page({path:'publication/'+p.id+'/',title:p.title+' | '+me.name,desc:p.summary,meta,main:`<div class="wrap detail">${detailTop(base,'papers','Publications')}<p class="eyebrow">${e(topics[p.topic])} / Research record</p><h1>${e(p.title)}</h1><div class="detail-meta">${status(p)}<span>${e(p.venue)} · ${when(p.date)}</span></div><p class="byline">${auth(p)}</p><section class="detail-body"><h2>In brief</h2><p>${e(p.summary)}</p>${p.note?`<p class="aside-note">${e(p.note)}</p>`:''}<div class="actions">${a(url(p),sourceLabel(p),'btn primary')}${(p.links||[]).map(([l,h])=>a(h,l,'btn')).join('')}</div><h2>Cite this work</h2><p class="citation">${e(citation(p))}</p><div class="record-actions">${copy(p)}<a class="textlink" href="cite.bib" download>Download BibTeX</a></div></section></div>`});}
for(const p of projects){const base='../../';await page({path:'project/'+p.id+'/',title:p.title+' | '+me.name,desc:p.lead,main:`<div class="wrap detail">${detailTop(base,'research','Research')}<p class="eyebrow">${e(p.label)} / Research project</p><h1>${e(p.title)}</h1><p class="detail-deck">${e(p.lead)}</p><div class="detail-plate" aria-hidden="true"><img src="${base}media/project-${p.art}.svg" width="360" height="145" alt=""></div><section class="detail-body"><h2>The question</h2><p>${e(p.body)}</p><h2>How we study it</h2><p>${e(p.method)}</p><h2>Read the work</h2><ul class="related">${p.papers.map(id=>{const r=papers.find(x=>x.id===id);return `<li><span class="pub-venue">${e(r.venue)} · ${r.date.slice(0,4)}</span>${a(paperlink(r,base),r.title)}</li>`}).join('')}${p.thesis?`<li><span class="pub-venue">Undergraduate thesis · IUB</span>${a(base+'uploads/thesis.pdf','BaTEClaCor: A Novel Dataset for Bangla Text Error Classification and Correction (PDF)')}</li>`:''}</ul></section></div>`});}
const fullTimeline=(base)=>`<div class="wrap detail">${detailTop(base,'about','Background')}<p class="eyebrow">Academic background</p><h1>Experience & honors</h1><div class="detail-body"><h2>Research & teaching</h2>${timeline(experience)}<h2>Education</h2>${timeline(education)}<h2>Service & honors</h2>${timeline(distinctions)}${a(base+'cv/index.html','View academic CV','btn')}</div></div>`;
await page({path:'experience/',title:'Experience & honors | '+me.name,main:fullTimeline('../')});
for(const section of ['project/','projects/'])await page({path:section,title:'Research projects | '+me.name,main:'<div class="wrap index-title"><h1>Research projects</h1></div>'+research('../')});
await page({path:'publication/',title:'Publications | '+me.name,main:'<div class="wrap index-title"><h1>Publication archive</h1></div>'+bibliography('../',true)});
await page({path:'authors/admin/',title:'About | '+me.name,main:'<div class="wrap index-title"><h1>'+e(me.name)+'</h1></div>'+profile('../../')});
await page({path:'author/admin/',title:'About | '+me.name,main:'<div class="wrap index-title"><h1>'+e(me.name)+'</h1></div>'+profile('../../')});
const cvHeader=`<div class="cv-head"><div><p class="eyebrow">Academic curriculum vitae</p><h1>${e(me.name)}</h1><p class="bangla" lang="bn">${e(me.bangla)}</p></div><div class="cv-buttons">${cvDownload('../','btn primary')}<button class="btn js-only" id="print" type="button">${ico('print')} Print web version</button></div></div>`;
const cvPubs=(heading,group)=>`<h2>${heading}</h2><ol class="cv-pubs">${papers.filter(p=>groupOf(p)===group).map(p=>`<li><span>${e(p.citeYear||p.date.slice(0,4))} · ${e(p.type)} · ${e(p.venue)}</span><a href="${e(paperlink(p,'../'))}">${e(p.title)}</a><p>${auth(p)}</p></li>`).join('')}</ol>`;
await page({path:'cv/',cls:'cv-page',title:'Academic CV | '+me.name,main:`<article class="wrap cv">${cvHeader}<p>${e(me.role)} · ${e(me.lab)}, ${e(me.university)}<br>${e(me.place)}, USA · ${a('mailto:'+me.email,me.email)}</p><div class="cv-profiles">${[['Portfolio',me.url],...Object.entries(me.profiles)].map(([l,h])=>a(h,l,'textlink')).join('')}</div><h2>Research interests</h2><p>Protein model–map validation and 3D segmentation; context-sensitive clinical and social NLP; language-model evaluation and Bangla NLP.</p><h2>Education</h2>${timeline(education)}${a('../uploads/thesis.pdf','Read the BaTEClaCor thesis (PDF)','textlink')}<h2>Research & teaching</h2>${timeline(experience)}${cvPubs('Peer-reviewed publications','published')}${cvPubs('Accepted conference paper','accepted')}${cvPubs('Preprint','preprint')}<h2>Selected presentations</h2>${timeline(presentations)}<h2>Service & honors</h2>${timeline(distinctions)}<h2>Skills & languages</h2><dl class="skills">${skillGroups.map(([k,v])=>`<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl><p class="cv-date">Updated ${review}.</p></article>`});
await write('.nojekyll','');
// No fake day-level dates: the portfolio stores month precision for most works.
const feed=(title,records)=>'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>'+e(me.name+' | '+title)+'</title><link>'+e(me.url)+'</link><description>'+e(title+' by '+me.name)+'</description><language>en</language>'+records.map(x=>'<item><title>'+e(x.title)+'</title><link>'+e(x.link)+'</link><guid>'+e(x.link)+'</guid><description>'+e(x.description)+'</description></item>').join('')+'</channel></rss>';
const pubItems=papers.map(p=>({title:p.title,link:me.url+'publication/'+p.id+'/',description:p.type+' · '+when(p.date)+'. '+p.summary,date:p.date}));
const noteItems=notes.map(n=>({title:n.title,link:n.url,description:n.venue+' · '+when(n.date)+'. '+n.text,date:n.date}));
await write('index.xml',feed('Research updates',[...pubItems,...noteItems].sort((a,b)=>b.date.localeCompare(a.date))));
await write('publication/index.xml',feed('Publications',pubItems));await write('project/index.xml',feed('Research projects',projects.map(p=>({title:p.title,link:me.url+'project/'+p.id+'/',description:p.lead}))));
await write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routeSet].sort().map(p=>'<url><loc>'+e(me.url+p)+'</loc></url>').join('')+'</urlset>');
await write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+me.url+'sitemap.xml\n');
console.log('Built '+routeSet.size+' static pages, '+papers.length+' records, '+projects.length+' projects.');
