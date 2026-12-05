(() => {
  'use strict';
  const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
  const announce=t=>{const el=$('#feedback');if(el)el.textContent=t;};
  const nav=$('#primary-nav'),menu=$('.nav-toggle');
  if(nav&&menu){
    const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
    menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
    nav.addEventListener('click',close);
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&nav.classList.contains('open')){close();menu.focus();}});
    const sections=$$('main section[id]').filter(el=>nav.querySelector('a[href="#'+el.id+'"]'));
    if('IntersectionObserver' in window&&sections.length){
      const visible=new Set();
      const observer=new IntersectionObserver(entries=>{
        entries.forEach(x=>x.isIntersecting?visible.add(x.target.id):visible.delete(x.target.id));
        const active=sections.find(x=>visible.has(x.id));
        $$('a',nav).forEach(l=>{if(active&&l.hash==='#'+active.id)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');});
      },{rootMargin:'-7% 0px -34% 0px'});sections.forEach(el=>observer.observe(el));
    }
  }
  const viewer=$('.viewer');
  if(viewer){
    const modes=$$('[data-mode]',viewer),panels=$$('[data-pane]',viewer);
    const slider=$('#slice-depth'),number=$('#slice-number'),toggle=$('#sweep'),label=$('[data-play-label]',toggle),playIcon=$('.play-icon',toggle);
    const positions=JSON.parse($('#slice-geometry').textContent),plane=$('[data-slice-plane]',viewer),rings=$$('[data-slice-outline]',viewer);
    const sliceNames=['Near the left tip, the cross-section is narrow.','The orange outline begins to widen in the left lobe.','The plane intersects the broad part of the left lobe.','The outline changes as the plane moves toward the middle.','At the middle slice, the highlighted section cuts through the central lobe.','The plane follows the changing surface to the right of center.','A different outline appears inside the right lobe.','The cross-section begins to narrow again.','Near the right tip, the orange outline is small.'];
    let timer=null;
    const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;label.textContent='Scan';playIcon.textContent='▷';toggle.setAttribute('aria-pressed','false');};
    const drawSlice=()=>{const i=Number(slider.value),d=positions[i];plane.setAttribute('d',d.plane);rings.forEach(r=>r.setAttribute('d',d.ring));number.textContent=(i+1)+' / '+positions.length;slider.setAttribute('aria-valuetext','Slice '+(i+1)+' of '+positions.length);$('#slice-text').textContent=sliceNames[i];};
    slider.addEventListener('input',()=>{stop();drawSlice();});
    toggle.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=positions.length-1){slider.value='0';drawSlice();}
      label.textContent='Pause';playIcon.textContent='Ⅱ';toggle.setAttribute('aria-pressed','true');
      timer=setInterval(()=>{slider.value=String(Math.min(+slider.value+1,positions.length-1));drawSlice();if(+slider.value===positions.length-1)stop();},600);
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe(viewer);
    modes.forEach(btn=>btn.addEventListener('click',()=>{
      stop();
      modes.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
      panels.forEach(p=>{p.hidden=p.dataset.pane!==btn.dataset.mode;});
    }));
    const scenes=[
      ['Our book club discussed ',' in the novel.','A conversation about a novel isn’t a report of personal use.'],
      ['I stopped drinking ',' last year.','The time phrase describes a past change. The speaker is not reporting current use.'],
      ['What does “','-free” mean on this label?','Here the speaker asks about wording on a label. A question is not a disclosure.']
    ];
    const examples=$$('[data-example]',viewer);
    examples.forEach(b=>b.addEventListener('click',()=>{const [before,after,why]=scenes[+b.dataset.example];$('#ex-before').textContent=before;$('#ex-after').textContent=after;$('#context-explanation').textContent=why;examples.forEach(el=>el.setAttribute('aria-pressed',String(b===el)));}));
    drawSlice();
  }
  const records=$$('[data-paper]');
  if(records.length){
    const input=$('#pub-search'),filters=$$('[data-topic]'),more=$('#pub-more'),reset=$('#pub-reset'),count=$('#pub-count'),empty=$('#pub-empty');
    let topic='all',q='',expanded=false;
    const fold=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[–—‑-]/g,' ').replace(/\s+/g,' ').trim();
    const valid=new Set(filters.map(b=>b.dataset.topic)), indexes=records.map(r=>fold(r.dataset.search));
    const read=()=>{const sp=new URLSearchParams(location.search);const t=sp.get('topic');topic=valid.has(t)?t:'all';q=sp.get('q')||'';input.value=q;expanded=sp.get('list')==='all';};
    const remember=()=>{try{const u=new URL(location.href);for(const [k,val] of [['q',q.trim()],['topic',topic==='all'?'':topic],['list',expanded?'all':'']]){if(val)u.searchParams.set(k,val);else u.searchParams.delete(k);}
      history.replaceState(null,'',u);}catch{/* Local file previews can restrict replaceState. */}};
    const draw=()=>{const words=fold(q).split(' ').filter(Boolean),filtered=topic!=='all'||words.length>0;let matches=0,shown=0;
      records.forEach((el,i)=>{const hit=(topic==='all'||el.dataset.theme===topic)&&words.every(word=>indexes[i].includes(word));
        if(hit)matches++;el.hidden=!hit||(!expanded&&!filtered&&matches>4);if(!el.hidden)shown++;});
      filters.forEach(b=>b.setAttribute('aria-pressed',String(topic===b.dataset.topic)));
      count.textContent=shown===matches?matches+' '+(matches===1?'record':'records'):'Showing '+shown+' of '+matches+' records';
      empty.hidden=matches>0;more.hidden=filtered||matches<=4;more.textContent=expanded?'Show fewer records':'Show all '+matches+' records';
      more.setAttribute('aria-expanded',String(expanded));
    };
    input.addEventListener('input',()=>{q=input.value;expanded=false;remember();draw();});
    filters.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;expanded=false;remember();draw();}));
    more.addEventListener('click',()=>{expanded=!expanded;remember();draw();if(!expanded)count.scrollIntoView({block:'center'});});
    reset.addEventListener('click',()=>{topic='all';q='';input.value='';expanded=false;remember();draw();input.focus();});
    window.addEventListener('popstate',()=>{read();draw();});read();draw();
  }
  $$('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
    const citation=btn.dataset.copy,original=btn.innerHTML;
    try{
      if(!navigator.clipboard?.writeText)throw Error('manual');
      await navigator.clipboard.writeText(citation);btn.textContent='Citation copied';announce('Citation copied to clipboard.');
      setTimeout(()=>{if(btn.textContent==='Citation copied')btn.innerHTML=original;},1800);
    }catch{
      let box=btn.nextElementSibling;if(!box||!box.classList.contains('manual-copy')){box=document.createElement('textarea');box.className='manual-copy';box.readOnly=true;box.setAttribute('aria-label','Citation to copy');box.value=citation;btn.after(box);}
      box.focus();box.select();announce('Citation selected. Use your device’s copy command.');
    }
  }));
  $('#print')?.addEventListener('click',()=>window.print());
  document.documentElement.classList.add('js');
})();
