// Offline regression checks. Uses only standard Node modules.
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {dirname,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {person,papers,projects,topics,notes,groupOf} from '../data/portfolio.mjs';
import {plateSlice} from './atlas-art.mjs';
const base=resolve(dirname(fileURLToPath(import.meta.url)),'../dist');
const read=async p=>readFile(resolve(base,p),'utf8');
async function scan(dir){let found=[];for(const x of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,x.name);if(x.isDirectory())found.push(...await scan(p));else found.push(p);}return found;}
const files=await scan(base),all=new Set(files),html=files.filter(x=>x.endsWith('.html')),ids=new Map(),sources=new Map(),errors=[];let links=0;
function htmlUnescape(s){return s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>');}
function list(s,re){return [...s.matchAll(re)].map(m=>m[1]);}
for(const p of html){
 const src=await readFile(p,'utf8');sources.set(p,src);const id=list(src,/\sid="([^"]+)"/g);ids.set(p,new Set(id));
 if(new Set(id).size!==id.length||list(src,/<(h1)(?:\s|>)/g).length!==1)errors.push('Invalid ID or h1: '+relative(base,p));
 if(!src.includes('name="viewport"')||!src.includes('id="main"'))errors.push('Missing responsive or landmark markup: '+p);
 if(!src.includes('<title>')||/lorem ipsum|YOUR_NAME|yourusername/i.test(src))errors.push('Incomplete content: '+p);
 for(const target of list(src,/\saria-controls="([^"]+)"/g))if(!id.includes(target))errors.push('Unresolved aria-controls: '+target);
}
for(const [p,s] of sources){for(const raw of list(s,/\s(?:href|src)="([^"]*)"/g)){
 const v=htmlUnescape(raw);if(/^https:\/\//.test(v)||v.startsWith('mailto:'))continue;
 if(/^\w+:|^\/\//.test(v)){errors.push('Unsafe scheme '+v);continue;}
 const [withoutHash,hash]=v.split('#');let dest=withoutHash?resolve(dirname(p),withoutHash.split('?')[0]):p;
 if(withoutHash.endsWith('/'))dest=resolve(dest,'index.html');
 links++;if(!dest.startsWith(base+sep)||!all.has(dest))errors.push(relative(base,p)+' → '+v);
 else if(hash&&!ids.get(dest)?.has(decodeURIComponent(hash)))errors.push('Missing anchor '+relative(base,p)+' → '+v);
}}
const css=await read('style.css');for(const u of list(css,/url\('([^']+)'\)/g))assert(all.has(resolve(base,u)),'Missing stylesheet asset '+u);
assert.equal(new Set(papers.map(p=>p.id)).size,papers.length);assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
const home=await read('index.html');assert(home.includes(person.bangla));assert.equal((home.match(/data-paper data-theme=/g)||[]).length,papers.length);
const cv=await read('cv/index.html');
assert(home.includes('href="'+person.cvFile+'"')&&cv.includes('href="../'+person.cvFile+'"')&&cv.includes(person.bangla),'Bilingual CV or PDF download missing');
const pdf=await readFile(resolve(base,person.cvFile));
assert(pdf.subarray(0,5).toString()==='%PDF-'&&pdf.equals(await readFile(resolve(base,'../site',person.cvFile))),'Public PDF differs from source');
const slices=JSON.parse(home.match(/<script type="application\/json" id="slice-geometry">([^<]+)<\/script>/)[1]);
assert.deepEqual(slices,Array.from({length:9},(_,i)=>plateSlice(i*12.5)));
for(const key of ['plane','ring'])assert.equal(new Set(slices.map(s=>s[key])).size,9,'Every slice must visibly change the '+key);
for(const p of papers.filter(p=>groupOf(p)==='accepted'))assert((await read('publication/'+p.id+'/cite.bib')).startsWith('@misc{'),'An accepted paper cannot be cited as a published proceedings record');
for(const p of papers){assert(topics[p.topic]&&p.authors.length&&p.summary&&p.title&&p.date,'Incomplete paper '+p.id);assert(/^\d{4}-(0[1-9]|1[0-2])$/.test(p.date));assert(p.url||/^10\.\d+\/.+/.test(p.doi));
 assert(all.has(resolve(base,'publication',p.id,'index.html')));assert((await read('publication/'+p.id+'/cite.bib')).includes(p.title));}
for(const p of projects)for(const id of p.papers)assert(papers.some(k=>k.id===id),'Dangling project reference '+id);
for(const n of notes)assert(new URL(n.url).hostname==='www.linkedin.com'&&n.text);
for(const doc of ['uploads/thesis.pdf','media/farhan-dehan.jpg','index.xml','sitemap.xml','.nojekyll'])await stat(resolve(base,doc));
assert.equal(errors.length,0,errors.slice(0,15).join('\n'));
console.log('Passed: '+html.length+' pages, '+links+' local references, accessible control targets, paper metadata, BibTeX, and project relationships.');
