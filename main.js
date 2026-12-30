const all=[...work,...interests];
const asset=(name)=>'assets/'+name+'.webp';
const pic=(name,alt,attrs='')=>'<img src="'+asset(name)+'" alt="'+alt.replaceAll('"','&quot;')+'" loading="lazy" '+attrs+'>';
const artwork=(p)=>p.image?'<div class="card-media">'+pic(p.image,p.imageAlt||p.title)+'</div>':'<div class="card-media text-media '+p.tone+'"><div class="technical-pattern"></div><span>'+ (p.type||p.sub||'Upcoming') +'</span><b>'+({suspension:'SUSPENSION',materials:'MATERIALS',control:'CONTROL',thesis:'RESEARCH',marshal:'MARSHALLING',rugby:'SPORT'}[p.tone]||'')+'</b></div>';
const metrics=(p)=>p.metrics?'<dl class="detail-metrics" aria-label="Key project figures">'+p.metrics.map(([v,l])=>'<div><dt>'+l+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>':'';
const tags=(p)=>p.tags?'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>':'';
function proof(p){const pair=Number.isInteger(p.proof)&&p.metrics?.[p.proof];return pair?'<div class="card-proof"><strong>'+pair[0]+'</strong><span>'+pair[1]+'</span></div>':''}
function card(p){return '<article class="project-card"><button class="card-open" data-id="'+p.id+'" aria-label="View '+p.title.replaceAll('"','&quot;')+'">'+artwork(p)+'<div class="card-body"><div class="metadata"><span>'+ (p.context||p.group||p.sub||p.type||'') +'</span>'+(p.year?'<span>'+p.year+'</span>':'')+'</div><h4 class="card-title">'+p.title+'</h4><p>'+p.summary+'</p>'+proof(p)+tags(p)+(p.status?'<div class="status">'+p.status+'</div>':'')+'<span class="card-action">'+(p.status?'View status':'View case study')+'</span></div></button></article>'}
const filterRoot=document.getElementById('discipline-filters');
filterRoot.innerHTML=[{id:'All',short:'All work'},...domains].map((d,i)=>'<button class="filter'+(i===0?' active':'')+'" data-filter="'+d.id+'" aria-pressed="'+(i===0)+'">'+d.short+'</button>').join('');
function renderProjects(filter='All'){
 const active=domains.filter(d=>filter==='All'||d.id===filter);
 document.getElementById('project-grid').innerHTML=active.map(d=>{
  const items=work.filter(p=>p.domain===d.id);
  return '<section class="expertise-group" aria-labelledby="expertise-'+d.id+'"><div class="expertise-heading"><div><h3 id="expertise-'+d.id+'">'+d.label+'</h3><p>'+d.description+'</p></div></div><div class="grid'+(items.length===2?' two-cards':'')+'">'+items.map(card).join('')+'</div></section>'
 }).join('');
 const visible=work.filter(p=>filter==='All'||p.domain===filter), planned=visible.filter(p=>p.status).length, completed=visible.length-planned;
 document.getElementById('project-count').textContent=completed+' '+(completed===1?'case study':'case studies')+(planned?' · '+planned+' planned':'');
}
renderProjects();
function interestTile({p,image,caption},duplicate=false){return '<article class="interest-tile"><button class="interest-open" data-id="'+p.id+'"'+(duplicate?' tabindex="-1"':'')+' aria-label="View '+caption.replaceAll('"','&quot;')+'"><div class="interest-photo">'+pic(image,p.imageAlt||caption)+'</div><div class="interest-copy"><h4>'+caption+'</h4><span>'+(p.stripCaption||'View photos')+'</span></div></button></article>'}
function renderInterestStrip(group){
  const viewport=document.getElementById(group+'-interests'), toggle=viewport.previousElementSibling.querySelector('.interest-motion');
  const topics=interests.filter(p=>p.collection===group);
  const items=topics.map(p=>({p,image:p.image,caption:p.title}));
  viewport.innerHTML='<div class="interest-track"><div class="interest-sequence">'+items.map(x=>interestTile(x)).join('')+'</div><div class="interest-sequence" aria-hidden="true">'+items.map(x=>interestTile(x,true)).join('')+'</div></div>';
  const sequence=viewport.querySelector('.interest-sequence'), motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused=motion.matches,hover=false,inView=false,last=0,fraction=0;
  function setPaused(value){paused=value;toggle.textContent=paused?'Play':'Pause';toggle.setAttribute('aria-label',(paused?'Play ':'Pause ')+viewport.getAttribute('aria-labelledby').replace('-heading','')+' slideshow');}
  setPaused(paused);
  toggle.addEventListener('click',()=>setPaused(!paused));
  motion.addEventListener('change',e=>setPaused(e.matches));
  viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
  viewport.addEventListener('pointerleave',()=>{hover=false});
  viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')setPaused(true)});
  viewport.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))setPaused(true)},{passive:true});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;last=0},{threshold:0.05}).observe(viewport);
  function frame(now){
    const elapsed=last?Math.min(now-last,100):0;last=now;
    if(inView&&!paused&&!hover&&!viewport.matches(':focus-within')&&!document.querySelector('dialog[open]')){
      fraction+=elapsed*0.035;
      const step=Math.floor(fraction);fraction-=step;
      if(step){const period=sequence.offsetWidth; if(period)viewport.scrollLeft=(viewport.scrollLeft+step)%period;}
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
for(const group of ['automotive','sports'])renderInterestStrip(group);
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});renderProjects(button.dataset.filter)}));
const detail=document.getElementById('detail'), light=document.getElementById('lightbox');let selected=null,photoIndex=0;
function gallery(p){if(!p.gallery?.length)return '';const item=([n,c],i)=>'<button data-photo="'+i+'"><figure>'+pic(n,c)+'<figcaption>'+c+'</figcaption></figure></button>';const grid=(start,end)=>'<div class="gallery-grid">'+p.gallery.slice(start,end).map((x,i)=>item(x,start+i)).join('')+'</div>';return '<div class="detail-gallery"><h3>Project gallery</h3>'+(p.galleryGroups?p.galleryGroups.map(([title,start,end])=>'<section class="gallery-group"><h4>'+title+'</h4>'+grid(start,end)+'</section>').join(''):grid(0,p.gallery.length))+'</div>'}
function sources(p){return p.sources?.length?'<section class="detail-sources"><h3>Project sources</h3><ul>'+p.sources.map(([label,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a></li>').join('')+'</ul></section>':''}
function openDetail(id){selected=all.find(p=>p.id===id);if(!selected)return;const p=selected;const domain=domains.find(d=>d.id===p.domain);document.getElementById('modal-body').innerHTML='<div class="detail-intro"><p class="eyebrow">'+[domain?.label,p.context||p.group||p.sub,p.year].filter(Boolean).join(' · ')+'</p><h2 id="modal-title">'+p.title+'</h2><p class="detail-summary">'+p.summary+'</p>'+tags(p)+(p.status?'<p class="status">'+p.status+'</p>':'')+'</div>'+(p.image?'<figure class="detail-hero">'+pic(p.image,p.imageAlt||p.title)+'</figure>':'')+(p.imageCredit?'<p class="cover-credit">'+p.imageCredit+'</p>':'')+metrics(p)+(p.details?'<div class="detail-text">'+p.details.map(([h,t])=>'<section><h3>'+h+'</h3><p>'+t+'</p></section>').join('')+'</div>':'')+gallery(p)+sources(p);detail.showModal();document.body.classList.add('locked');detail.scrollTop=0;detail.querySelector('#close-modal').focus()}
document.addEventListener('click',e=>{const open=e.target.closest('[data-id]');if(open)openDetail(open.dataset.id);const photo=e.target.closest('[data-photo]');if(photo){photoIndex=Number(photo.dataset.photo);showPhoto();light.showModal()}})
function showPhoto(){const [n,c]=selected.gallery[photoIndex];document.getElementById('light-img').src=asset(n);document.getElementById('light-img').alt=c;document.getElementById('light-caption').textContent=c+' · '+(photoIndex+1)+' / '+selected.gallery.length;document.getElementById('prev').disabled=photoIndex===0;document.getElementById('next').disabled=photoIndex===selected.gallery.length-1}
function move(dir){photoIndex=Math.max(0,Math.min(selected.gallery.length-1,photoIndex+dir));showPhoto()}
document.getElementById('prev').onclick=()=>move(-1);document.getElementById('next').onclick=()=>move(1);document.getElementById('light-close').onclick=()=>light.close();document.getElementById('close-modal').onclick=()=>detail.close();detail.addEventListener('close',()=>document.body.classList.remove('locked'));for(const d of [detail,light])d.addEventListener('click',e=>{if(e.target===d)d.close()});document.addEventListener('keydown',e=>{if(light.open){if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}});
const menu=document.querySelector('.menu');menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));document.querySelector('nav').classList.toggle('visible',!open)};document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');document.querySelector('nav').classList.remove('visible')}));
