/* Code van de website. De teksten en foto's staan in inhoud.js. */
(function(){
var I=INHOUD;
var IMG=(typeof IMGDATA!=='undefined')?IMGDATA:{};
function src(p){return IMG[p]||p}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

/* Lokale tekstaanpassingen blijven alleen in deze browser bewaard. */
var EDIT_KEY='xander-lievens-site-edits-v1';
var OV={};
try{OV=JSON.parse(localStorage.getItem(EDIT_KEY)||'{}');if(!OV||typeof OV!=='object'||Array.isArray(OV))OV={}}catch(e){OV={}}
var editing=false;
function T(key,def){return Object.prototype.hasOwnProperty.call(OV,key)?OV[key]:def}
function saveLocalEdits(){
  app.querySelectorAll('[data-k]').forEach(function(el){var key=el.getAttribute('data-k');if(key)OV[key]=el.innerText.replace(/\r/g,'').trim()});
  try{localStorage.setItem(EDIT_KEY,JSON.stringify(OV))}catch(e){}
  var mail=app.querySelector('.contact-mail'),phone=app.querySelector('.contact-phone');
  if(mail)mail.href='mailto:'+mail.innerText.trim();
  if(phone)phone.href='tel:'+phone.innerText.replace(/[^+\d]/g,'');
  setFooter();
}
function armEditing(){
  app.querySelectorAll('[data-k]').forEach(function(el){
    el.contentEditable=editing?'true':'false';
    el.setAttribute('spellcheck','true');
    if(editing){
      el.addEventListener('input',saveLocalEdits);
      el.addEventListener('click',function(e){e.preventDefault()});
    }
  });
}
function updateEditControls(){
  var button=document.getElementById('edit-toggle'),note=document.getElementById('edit-note');
  document.body.classList.toggle('editing',editing);
  if(button){button.textContent=editing?'Klaar met bewerken':'Bewerken';button.setAttribute('aria-pressed',editing?'true':'false')}
  if(note){note.hidden=!editing;note.textContent='Klik op omrande tekst om die aan te passen. Je wijzigingen worden alleen in deze browser bewaard. Vraag me om ze ook op de gedeelde link te publiceren.'}
}
function initEditControls(){
  var button=document.getElementById('edit-toggle');if(!button)return;
  button.addEventListener('click',function(){
    if(editing)saveLocalEdits();
    editing=!editing;
    updateEditControls();
    armEditing();
  });
  updateEditControls();
}
/* Een bewerkbaar tekstelement: tag, sleutel, standaardtekst, klasse, extra attributen */
function E(tag,key,def,cls,extra){
  var v=T(key,def);
  if(v===''&&!editing)return '';
  return '<'+tag+(cls?' class="'+cls+'"':'')+' data-k="'+key+'"'+(extra||'')+'>'+esc(v)+'</'+tag+'>';
}

var byId={};I.activiteiten.forEach(function(a){byId[a.id]=a});
var PAGES=[{id:'over-mij',label:I.over.label}].concat(I.paginas);
var pageById={};PAGES.forEach(function(p){pageById[p.id]=p});
var app=document.getElementById('app'),tocEl=document.getElementById('toc'),navEl=document.getElementById('nav');

document.getElementById('brand').textContent=I.site.naam;
document.getElementById('foot1').textContent=I.site.voettekst[0];
document.title=I.site.titel;
navEl.innerHTML=PAGES.map(function(p){return '<a href="#'+p.id+'" data-p="'+p.id+'">'+esc(p.label)+'</a>'}).join('');

var cur=[],idx=0,lbAct=null;
function cap(a,p){var b=a.bijschriften||{};return b[p]||a.titel}

function actSection(a){
  var hero;
  if(a.geenFoto){
    hero='';
  }else if(a.omslag){
    hero='<figure class="hero-fig"><img src="'+src(a.omslag)+'" alt="'+esc(a.titel)+'"'+(a.positie?' style="object-position:'+a.positie+'"':'')+'>'+(a.datum?'<figcaption class="mono">'+esc(a.datum)+'</figcaption>':'')+'</figure>';
  }else{
    hero='<div class="slot" style="margin-top:20px"><span class="mono">Foto</span><p>Hier komt een foto.</p></div>';
  }
  var rest='';
  (a.fotos||[]).forEach(function(p,k){
    if(p===a.omslag)return;
    rest+='<button type="button" data-a="'+a.id+'" data-i="'+k+'" aria-label="Foto vergroten"><img src="'+src(p)+'" alt="'+esc(cap(a,p))+'" loading="lazy"></button>';
  });
  if(rest)rest='<div class="gallery">'+rest+'</div>';
  var body=(a.tekst||[]).map(function(t,n){return E('p','a.'+a.id+'.t.'+n,t)}).join('');
  return '<section class="act" id="s-'+a.id+'">'+E('h2','a.'+a.id+'.titel',a.titel,'sec')+hero+'<div class="body">'+body+'</div>'+rest+'</section>';
}

function contactHtml(){
  var c=I.contact,m=T('contact.email',c.email),phone=T('contact.phone',c.phone||'');
  var links=(c.links||[]).filter(function(l){return /^https:\/\//.test(l.url)}).map(function(l){return '<a class="contact-link" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.naam)+'</a>'}).join('');
  return '<section id="s-contact" class="blk">'+E('h2','contact.titel',c.titel,'sec')+E('p','contact.tekst',c.tekst,'',' style="margin-bottom:16px"')+
   '<div class="contact-row">'+E('a','contact.email',c.email,'contact-mail',' href="mailto:'+esc(m)+'"')+'<button type="button" class="copy-btn" id="copy">Kopieer e-mailadres</button></div>'+
   (phone?'<p class="contact-phone-row">Telefoon: '+E('a','contact.phone',phone,'contact-phone',' href="tel:'+esc(phone.replace(/[^+\d]/g,''))+'"')+'</p>':'')+
   (links?'<div class="contact-links">'+links+'</div>':'')+'</section>';
}
function wireContact(){
  var b=document.getElementById('copy');if(!b)return;
  b.addEventListener('click',function(){
    var m=T('contact.email',I.contact.email),done=function(){b.textContent='Gekopieerd';setTimeout(function(){b.textContent='Kopieer e-mailadres'},1800)};
    var fb=function(){var el=document.querySelector('.contact-mail');if(el&&window.getSelection){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}b.textContent='Selecteer het e-mailadres om te kopiëren'};
    try{navigator.clipboard.writeText(m).then(done,fb)}catch(e){fb()}
  });
}

function overMij(){
  var o=I.over;
  var cards=I.paginas.map(function(p){
    var ph=p.omslag?'<div class="ph"><img src="'+src(p.omslag)+'" alt="" loading="lazy"'+(p.positie?' style="object-position:'+p.positie+'"':'')+'></div>':'<div class="ph text"><b>'+esc(p.omslagTekst||'Binnenkort')+'</b></div>';
    return '<a class="card" href="#'+p.id+'">'+ph+'<h3>'+esc(p.label)+'</h3></a>'}).join('');
  var ints=I.interesses.items.map(function(t,n){return '<div class="theme">'+E('b','int.'+n+'.titel',t.titel)+E('p','int.'+n+'.tekst',t.tekst)+'</div>'}).join('');
  app.innerHTML=
  '<section id="s-wie" class="blk" style="padding-top:0"><div class="me-grid"><div><p class="mono kicker">'+esc(o.kicker)+'</p><h1 class="big">'+esc(o.voornaam)+' <em>'+esc(o.achternaam)+'</em></h1>'+
  E('p','over.tekst',o.tekst,'lead')+'</div>'+
  '<figure class="me-fig" id="me-fig"><div class="me-slot"><span class="mono">Hier komt een foto van mij</span></div></figure></div></section>'+
  '<section id="s-interesse" class="blk">'+E('h2','int.titel',I.interesses.titel,'sec')+E('p','int.intro',I.interesses.intro||'','muted',' style="margin-bottom:20px"')+'<div class="theme-list">'+ints+'</div></section>'+
  '<section id="s-activiteiten" class="blk">'+E('h2','act.titel',I.activiteitenTitel,'sec')+'<div style="height:20px"></div><div class="pages">'+cards+'</div></section>'+
  contactHtml();
  wireContact();
  if(o.foto){var im=new Image();im.alt=o.voornaam+' '+o.achternaam;im.onload=function(){var f=document.getElementById('me-fig');if(f){f.innerHTML='';f.appendChild(im)}};im.src=src(o.foto)}
  return [['s-wie','Wie ben ik'],['s-interesse',T('int.titel',I.interesses.titel)],['s-activiteiten',T('act.titel',I.activiteitenTitel)],['s-contact',T('contact.titel',I.contact.titel)]];
}

function listPage(p){
  if(p.documenten){
    app.innerHTML='<section id="s-intro" class="blk" style="padding-top:0"><p class="mono kicker">Documenten</p>'+E('h1','pag.cv-pop.titel',p.titel,'big')+E('p','pag.cv-pop.intro',p.intro,'lead')+'</section><div class="doc-actions doc-bundle"><a class="doc-link download-zip" href="documenten/download/xander-lievens-documenten.zip" download="xander-lievens-documenten.zip">Download alle documenten (ZIP)</a></div>'+ 
      '<section class="act" id="s-cv"><h2 class="sec">Curriculum vitae</h2><p>Mijn meest recente cv.</p><div class="doc-actions"><a class="doc-link primary" href="documenten/cv-xander-lievens.pdf" target="_blank" rel="noopener">CV bekijken (PDF)</a><a class="doc-link download-file" href="documenten/download/cv-xander-lievens.pdf" download="cv-xander-lievens.pdf">CV downloaden (PDF)</a><a class="doc-link download-file" href="documenten/download/cv-xander-lievens.docx" download="cv-xander-lievens.docx">CV downloaden (Word)</a></div><p class="doc-format">PDF bekijken of downloaden · Word-bestand downloaden</p></section>'+ 
      '<section class="act" id="s-pop"><h2 class="sec">Persoonlijk ontwikkelingsplan</h2><p>Mijn POP voor de stage bij Syncura, met de eindevaluatie.</p><div class="doc-actions"><a class="doc-link primary" href="documenten/pop-xander-lievens.pdf" target="_blank" rel="noopener">POP bekijken (PDF)</a><a class="doc-link download-file" href="documenten/download/pop-xander-lievens.pdf" download="pop-xander-lievens.pdf">POP downloaden (PDF)</a><a class="doc-link download-file" href="documenten/download/pop-xander-lievens.docx" download="pop-xander-lievens.docx">POP downloaden (Word)</a></div><p class="doc-format">PDF bekijken of downloaden · Word-bestand downloaden</p></section>';
    return [['s-intro','Overzicht'],['s-cv','CV'],['s-pop','POP']];
  }
  var secs=p.items.map(function(id){return actSection(byId[id])}).join('');
  var multi=p.items.length>1;
  app.innerHTML='<section id="s-intro" class="blk" style="padding-top:0"><p class="mono kicker">Activiteiten</p><h1 class="big">'+esc(p.titel)+'</h1>'+E('p','pag.'+p.id+'.intro',p.intro,'lead')+'</section><div style="margin-top:clamp(36px,6vw,64px)">'+secs+'</div>';
  var t=[['s-intro','Inleiding']];
  if(multi)p.items.forEach(function(id){t.push(['s-'+id,T('a.'+id+'.titel',byId[id].titel)])});
  else t.push(['s-'+p.items[0],'Mijn verhaal']);
  app.querySelectorAll('.gallery button').forEach(function(b){b.addEventListener('click',function(){openLb(+b.getAttribute('data-i'),byId[b.getAttribute('data-a')])})});
  return t;
}

var spyFn=null,fitFn=null,forced=null,ticking=false;
function buildToc(items){
  tocEl.innerHTML=items.map(function(t){return '<li><a href="#" data-t="'+t[0]+'">'+esc(t[1])+'</a></li>'}).join('');
  forced=null;
  var sp=document.createElement('div');sp.id='spacer';sp.setAttribute('aria-hidden','true');app.appendChild(sp);
  fitFn=function(){
    sp.style.height='0px';
    var last=document.getElementById(items[items.length-1][0]);if(!last)return;
    var room=document.documentElement.scrollHeight-(last.getBoundingClientRect().top+window.scrollY);
    sp.style.height=Math.max(0,window.innerHeight-88-room)+'px';
  };
  fitFn();
  var links=[].slice.call(tocEl.querySelectorAll('a'));
  function setActive(id){links.forEach(function(a){var on=a.getAttribute('data-t')===id;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  spyFn=function(){
    ticking=false;
    if(forced){setActive(forced);return}
    var cur=items[0][0];
    for(var k=0;k<items.length;k++){var el=document.getElementById(items[k][0]);if(el&&el.getBoundingClientRect().top<=110)cur=items[k][0]}
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=items[items.length-1][0];
    setActive(cur);
  };
  links.forEach(function(a){a.addEventListener('click',function(e){
    e.preventDefault();
    var id=a.getAttribute('data-t'),el=document.getElementById(id);
    if(!el)return;
    forced=id;setActive(id);
    if(fitFn)fitFn();
    var y=el.getBoundingClientRect().top+window.scrollY-88;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
  })});
  spyFn();
}
window.addEventListener('resize',function(){if(fitFn)fitFn()});
app.addEventListener('load',function(){if(fitFn)fitFn()},true);
window.addEventListener('scroll',function(){if(spyFn&&!ticking){ticking=true;requestAnimationFrame(spyFn)}},{passive:true});
['wheel','touchstart','keydown'].forEach(function(ev){window.addEventListener(ev,function(){if(forced){forced=null}},{passive:true})});

function lbShow(){var im=document.getElementById('lb-img');im.src=src(cur[idx]);im.alt=cap(lbAct,cur[idx]);document.getElementById('lb-cap').textContent=cap(lbAct,cur[idx])+'  ·  '+(idx+1)+' / '+cur.length}
function openLb(i,a){lbAct=a;cur=a.fotos;idx=i;lbShow();var d=document.getElementById('lb');if(d.showModal)d.showModal();else d.setAttribute('open','')}
document.getElementById('lb-close').addEventListener('click',function(){document.getElementById('lb').close()});
document.getElementById('lb-prev').addEventListener('click',function(){idx=(idx-1+cur.length)%cur.length;lbShow()});
document.getElementById('lb-next').addEventListener('click',function(){idx=(idx+1)%cur.length;lbShow()});
document.getElementById('lb').addEventListener('click',function(e){if(e.target===this)this.close()});

function setFooter(){
  var m=T('contact.email',I.contact.email),f=document.getElementById('foot2');
  f.textContent='';
  if(m){var l=document.createElement('a');l.href='mailto:'+m;l.textContent=m;f.appendChild(l)}
}

function route(){
  var h=(location.hash||'').replace('#','');
  if(!pageById[h])h='over-mij';
  var d=document.getElementById('lb');if(d.open)d.close();
  var t=h==='over-mij'?overMij():listPage(pageById[h]);
  buildToc(t);
  setFooter();
  navEl.querySelectorAll('a').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('data-p')===h?'page':'false')});
  var cu=navEl.querySelector('[aria-current="page"]');if(cu&&cu.scrollIntoView)cu.scrollIntoView({inline:'center',block:'nearest'});
  if(editing)armEditing();
  window.scrollTo(0,0);
  if(spyFn)spyFn();
}
window.addEventListener('hashchange',route);


initEditControls();
route();

})();
