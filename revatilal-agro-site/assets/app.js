/* ===== EDIT YOUR CONTACT DETAILS HERE ===== */
const CONTACT={
  whatsapp:"",   // digits with country code, e.g. "919876543210"
  phone:"",      // e.g. "+91 98765 43210"
  email:"",      // e.g. "info@revatilalagro.com"
  address:""     // full address; it also drives the map on the Contact page
};
/* ========================================== */
const I={"wheat": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 22V8\"/><path d=\"M12 8c-3 0-4-2-4-4 3 0 4 2 4 4zM12 8c3 0 4-2 4-4-3 0-4 2-4 4zM12 14c-3 0-4-2-4-4 3 0 4 2 4 4zM12 14c3 0 4-2 4-4-3 0-4 2-4 4zM12 20c-3 0-4-2-4-4 3 0 4 2 4 4zM12 20c3 0 4-2 4-4-3 0-4 2-4 4z\"/></svg>", "bean": "<svg viewBox=\"0 0 24 24\"><path d=\"M9 3c4 0 8 3 8 8 0 5-4 10-9 10-3 0-5-2-5-5 0-6 3-13 6-13z\"/><path d=\"M9 8c2 1 3 3 3 5\"/></svg>", "sun": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/></svg>", "leaf": "<svg viewBox=\"0 0 24 24\"><path d=\"M5 19c0-9 5-14 14-14 0 9-5 14-14 14z\"/><path d=\"M5 19l8-8\"/></svg>", "apple": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 7c-2-2-6-1-6 4 0 5 3 10 6 10s6-5 6-10c0-5-4-6-6-4z\"/><path d=\"M12 7c0-2 1-3 3-4\"/></svg>", "tractor": "<svg viewBox=\"0 0 24 24\"><circle cx=\"7\" cy=\"17\" r=\"4\"/><circle cx=\"18\" cy=\"18\" r=\"2.5\"/><path d=\"M7 13V7h6l2 5h4v4M13 12H9\"/></svg>", "sprout": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 21v-9\"/><path d=\"M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 2-5 6-5 0 3-2 5-6 5z\"/></svg>", "bag": "<svg viewBox=\"0 0 24 24\"><path d=\"M7 7h10l2 4v10H5V11z\"/><path d=\"M9 7l1-4h4l1 4M9 15h6\"/></svg>", "drop": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z\"/></svg>", "waves": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 8c3-2 6 2 9 0s6 2 9 0M3 14c3-2 6 2 9 0s6 2 9 0M3 20c3-2 6 2 9 0s6 2 9 0\"/></svg>", "sickle": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 20c0-9 6-15 16-15-1 7-6 11-12 11\"/><path d=\"M4 20l6-6\"/></svg>", "gear": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\" stroke-dasharray=\"3.2 2.2\"/></svg>", "store": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 10 12 4l9 6v10H3z\"/><path d=\"M8 20v-6h8v6M8 17h8\"/></svg>", "bale": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\"/></svg>", "tree": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M12 15v6M9 21h6\"/></svg>", "hoe": "<svg viewBox=\"0 0 24 24\"><path d=\"M5 21 17 6\"/><path d=\"M14 4l6 5-3 2-5-4z\"/></svg>", "milk": "<svg viewBox=\"0 0 24 24\"><path d=\"M9 3h6v4l2 3v11H7V10l2-3z\"/><path d=\"M7 14h10\"/></svg>", "grid": "<svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>", "rain": "<svg viewBox=\"0 0 24 24\"><path d=\"M7 15a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z\"/><path d=\"M9 19l-1 2M13 19l-1 2M17 19l-1 2\"/></svg>", "snow": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7\"/></svg>", "chat": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 20l1.5-4A8 8 0 1 1 8 18.5z\"/><path d=\"M9 10h6M9 13h4\"/></svg>"};
I.pin='<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
I.phone='<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>';
I.mail='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
const $=id=>document.getElementById(id),Q=(s,r=document)=>[...r.querySelectorAll(s)];
Q('[data-ic]').forEach(e=>e.innerHTML=I[e.dataset.ic]||'');
const y=$('y');if(y)y.textContent=new Date().getFullYear();
const nav=Q('nav')[0],bg=Q('.burger')[0];if(bg){bg.onclick=()=>nav.classList.toggle('open')}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.12});
Q('.rv').forEach(el=>io.observe(el));
const total=D=>D.reduce((a,g)=>a+g.s.reduce((b,s)=>b+s.i.length,0),0);
Q('[data-n]').forEach(e=>e.textContent={seedItems:total(SEEDS),machItems:total(MACH),seedGroups:SEEDS.length,machGroups:MACH.length}[e.dataset.n]);
/* contact details */
const wa=t=>'https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(t);
Q('[data-c]').forEach(e=>{const k=e.dataset.c,v=k==='wa'?CONTACT.whatsapp:CONTACT[k];
  if(!v){e.textContent=e.dataset.empty||'To be added';return}
  if(k==='wa'){e.textContent='+'+v;e.closest('a').href=wa('Hello Revatilal Agro, I would like to enquire about your products.')}
  else{e.textContent=v;const a=e.closest('a');if(a)a.href=k==='phone'?'tel:'+v.replace(/\s/g,''):k==='email'?'mailto:'+v:'#'}});
const mp=$('map');if(mp&&CONTACT.address)mp.innerHTML='<iframe title="Map" loading="lazy" src="https://www.google.com/maps?q='+encodeURIComponent(CONTACT.address)+'&output=embed"></iframe>';
/* catalogue (seeds / machinery pages) */
const cat=$('cat');
if(cat){const D=cat.dataset.set==='seeds'?SEEDS:MACH;
  cat.innerHTML=D.map((g,i)=>{const n=g.s.reduce((a,s)=>a+s.i.length,0);
    return `<details class="grp rv" ${i?'':'open'}><summary><i class="gi">${I[g.ic]}</i><span><h3>${g.t}</h3><small>${n} listed</small></span></summary><div class="chips">${g.s.map(s=>(s.h?`<div class="sub">${s.h}</div>`:'')+s.i.map(x=>`<a href="contact.html?p=${encodeURIComponent(x)}">${x}</a>`).join('')).join('')}</div></details>`}).join('')+'<p class="nores" id="none" hidden style="color:var(--mut)">Nothing matches that search. Try a shorter word, or <a href="contact.html" style="color:var(--g2);font-weight:700">ask our team</a>.</p>';
  Q('.rv',cat).forEach(e=>e.classList.add('on'));
  const q=$('q'),c=$('cnt');
  q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let tot=0;
    Q('details.grp',cat).forEach(d=>{let n=0;Q('.chips a',d).forEach(a=>{const m=!v||a.textContent.toLowerCase().includes(v)||d.querySelector('h3').textContent.toLowerCase().includes(v);a.hidden=!m;if(m)n++});
      Q('.sub',d).forEach(s=>s.hidden=!!v);d.hidden=!n;if(v&&n)d.open=true;tot+=n});
    c.textContent=v?tot+' found':'';$('none').hidden=tot>0})}
/* enquiry form */
const f=$('f');
if(f){const p=new URLSearchParams(location.search).get('p');if(p)$('p').value=p;
  $('pl').innerHTML=[...SEEDS,...MACH].map(g=>`<option value="${g.t}">`).join('');
  f.addEventListener('submit',e=>{e.preventDefault();
    window.open(wa(`Hello Revatilal Agro, I am ${$('n').value}. I would like to enquire about ${$('p').value||'your products'}. ${$('m').value}`),'_blank')})}
