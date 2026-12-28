/* Earned status is derived from original quiz records. Opening a box never modifies quiz progress. */
(() => {
  const subjects=[
    {id:'writing',name:'Applied Academic Writing',short:'Writing',toy:'The Storykeeper',key:'midterm-survival-sections-v2',sections:7,questions:15,href:'writing.html',kind:'story',lore:'Carries a book of unfinished stories, waiting for someone brave enough to write the next chapter.'},
    {id:'ai',name:'AI in Office Application and Business',short:'AI & Business',toy:'The Little Inventor',key:'midterm-survival-ai-v1',sections:null,questions:null,href:null,kind:'inventor',lore:'Collects curious ideas, lost screws and impossible little inventions.'},
    {id:'finance',name:'Financial Literacy',short:'Financial Literacy',toy:'The Coin Gardener',key:'midterm-survival-finance-v1',sections:5,questions:15,href:'finance.html',kind:'gardener',lore:'Plants tiny seeds and patiently watches them grow into something precious.'},
    {id:'marketing',name:'Introduction to Digital Marketing',short:'Digital Marketing',toy:'The Signal Scout',key:'midterm-survival-marketing-v1',sections:4,questions:15,href:'marketing.html',kind:'scout',lore:'Follows signals beyond the horizon, looking for stories worth sharing.'},
    {id:'philosophy',name:'Moral Philosophy',short:'Moral Philosophy',toy:'The Quiet Thinker',key:'midterm-survival-philosophy-v1',sections:null,questions:null,href:null,kind:'thinker',lore:'Sits with a little lantern and the questions that do not have easy answers.'}
  ];
  const secret={id:'secret',name:'All five subjects',short:'Secret edition',toy:'The Night Wanderer',kind:'secret',lore:'For the one who crossed every little world. A light to carry into whatever comes next.'};
  const variants=subjects.map(s=>({...s,id:s.id+'-hard',base:s.id,foil:true,toy:s.toy+' · Gold Edition',short:s.short+' · Gold',lore:s.lore+' A gold-edition keepsake for completing every Hard section.'}));
  const toys=[...subjects,...variants,secret];
  const openKey='midterm-survival-opened-collectibles-v1';
  let opened=new Set();
  try{const raw=JSON.parse(localStorage.getItem(openKey)||'[]');if(Array.isArray(raw))opened=new Set(raw.filter(id=>toys.some(s=>s.id===id)))}catch{}
  function complete(subject,override,mode='hard'){
    if(!subject?.sections||!subject.questions)return false;
    const per=mode==='easy'?8:subject.questions;
    try{
      const data=override??JSON.parse(localStorage.getItem(mode==='easy'?'midterm-survival-'+subject.id+'-easy-v1':subject.key)||'null');
      return Array.isArray(data)&&data.length===subject.sections&&data.every(p=>p&&Number.isInteger(p.bestScore)&&p.bestScore>=0&&p.bestScore<=per&&Number.isInteger(p.index)&&p.index>=0&&p.index<=per);
    }catch{return false}
  }
  function state(overrideId,overrideProgress){
    const hard=subjects.map(s=>complete(s,s.id===overrideId?overrideProgress:undefined,'hard')||(s.id==='writing'&&opened.has('writing-hard')));
    const unlocked=subjects.map((s,i)=>hard[i]||complete(s,undefined,'easy')||(s.id==='writing'&&opened.has('writing')));
    const count=unlocked.filter(Boolean).length,all=unlocked.every(Boolean);
    const claimed=subjects.filter((s,i)=>unlocked[i]&&opened.has(s.id)).length;
    const hardReady=variants.filter((s,i)=>hard[i]&&!opened.has(s.id)).length;
    return {unlocked,hard,count,secret:all,claimed,ready:count-claimed+hardReady+(all&&!opened.has('secret')?1:0)};
  }
  function isEarned(toy,s){return toy.id==='secret'?s.secret:toy.foil?s.hard[subjects.findIndex(t=>t.id===toy.base)]:s.unlocked[subjects.indexOf(toy)]}
  const art=toy=>'<div class="figure-art '+toy.kind+(toy.foil?' foil-art':'')+'" role="img" aria-label="'+toy.toy+' art toy"></div>';
  function box(toy,ready){
    const kind=(toy.id==='secret'?'secret':toy.kind)+(toy.foil?' foil-box':'');
    return '<div class="box-stage '+kind+' '+(ready?'box-ready':'')+'" aria-hidden="true"><div class="box-shadow"></div><div class="blind-box"><div class="box-front"><span class="box-brand">little<br>wanderers</span><span class="box-symbol">'+(toy.id==='secret'?'✦':'?')+'</span><span class="box-series">'+(toy.id==='secret'?'SECRET EDITION':toy.short)+'</span></div></div></div>';
  }
  function card(toy,earned,preview=false,compact=false){
    const revealed=preview&&toy.id!=='secret'&&!toy.foil||earned&&opened.has(toy.id)&&!preview;
    const ready=earned&&!revealed&&!preview, mystery=toy.id==='secret';
    const status=preview&&revealed?'Preview':revealed?'Collected':ready?'Ready to open':mystery?'Secret edition':toy.href?'Locked':'Coming soon';
    const title=revealed?toy.toy:mystery?'Secret collectible':toy.short+' box';
    const detail=revealed?toy.name:mystery?'Complete all five subjects in Easy or Hard mode':toy.foil?'Finish every Hard section':toy.name;
    const actions=compact?'':(ready?'<button class="toy-button primary" data-open="'+toy.id+'" type="button">Unbox <span aria-hidden="true">✧</span></button>':revealed?'<button class="toy-button" data-view="'+toy.id+'" type="button">View figure</button>':!preview&&toy.href?'<a class="toy-button" href="'+toy.href+'">Practice subject</a>':'');
    return '<article id="collect-'+toy.id+'" class="toy-card '+toy.kind+(toy.foil?' foil-card':'')+' '+(revealed?'revealed':ready?'ready':'locked')+'"><div class="toy-stage">'+(revealed?art(toy):box(toy,ready))+'<span class="toy-status">'+status+'</span></div><div class="toy-info"><h3>'+title+'</h3><p>'+detail+'</p>'+actions+'</div></article>';
  }
  function subjectPanel(id,progress,mini=false){
    const subject=subjects.find(s=>s.id===id);if(!subject)return '';
    const s=state(id,progress),earned=s.unlocked[subjects.indexOf(subject)],claimed=earned&&opened.has(id);
    const title=claimed?'Your collectible':earned?'You earned a blind box!':'Your subject reward';
    const detail=claimed?'Your figure is saved in the collection.':earned?'You finished every section in Easy or Hard mode. Open your box to reveal your figure.':'Finish every section in Easy or Hard mode to earn a box. No perfect score needed.';
    return '<section class="collectible-panel'+(mini?' is-mini':'')+'" aria-label="Subject collectible"><div class="collectible-panel-heading"><div><h2>'+title+'</h2><p>'+detail+'</p></div><a class="collection-link" href="collection.html#collect-'+id+'">'+(earned&&!claimed?'Open box ✧':'View collection →')+'</a></div>'+card(subject,earned,false,true)+(s.hard[subjects.indexOf(subject)]?'<a class="secret-notice" href="collection.html#collect-'+id+'-hard">✦ '+(opened.has(id+'-hard')?'View your Gold Edition':'Hard mode complete! Open your Gold Edition')+'</a>':'<p class="tool-muted">Finish Hard mode for a bonus Gold Edition.</p>')+(s.secret&&!opened.has('secret')?'<a class="secret-notice" href="collection.html#collect-secret">✦ All five complete. Your secret box is ready!</a>':'')+'</section>';
  }
  const preview=new URLSearchParams(location.search).get('demo')==='rewards';
  function renderCollection(){
    const target=document.querySelector('#collection-shelf');if(!target)return;
    const s=state();
    document.querySelector('#collection-count').textContent=s.count+'/5 earned';
    document.querySelector('#opened-count').textContent=s.claimed+'/5 opened';
    document.querySelector('#collection-meter').style.width=s.count/5*100+'%';
    document.querySelector('#collection-meter-track').setAttribute('aria-valuenow',s.count);
    document.querySelector('#demo-note').hidden=!preview;
    target.innerHTML=subjects.map((subject,i)=>card(subject,s.unlocked[i],preview)).join('')+card(secret,s.secret&&!preview,preview);
    const bonus=document.querySelector('#hard-collection');if(bonus){bonus.hidden=preview;bonus.querySelector('#hard-shelf').innerHTML=variants.map((toy,i)=>card(toy,s.hard[i],false)).join('')}
    const status=document.querySelector('#secret-state');
    status.textContent=s.secret?(opened.has('secret')?'Secret collected':'Secret box ready'):'Secret locked · '+(5-s.count)+' subject'+(5-s.count===1?'':'s')+' left';
    document.querySelector('#collection-caption').textContent=s.secret?'Every subject finished. The rare edition is yours.':s.ready?'You have '+s.ready+' unopened '+(s.ready===1?'box':'boxes')+' waiting.':'Five little worlds to explore. One mystery to discover.';
  }
  const dialog=document.querySelector('#figure-dialog');
  let returnFocus=null,revealSequence=0;
  function show(id,claim){
    const toy=toys.find(s=>s.id===id);if(!toy||!dialog)return;
    const s=state(),earned=isEarned(toy,s);
    if(claim){
      if(preview||!earned||opened.has(id))return;
      window.StudyFocus?.sound('box');opened.add(id);try{localStorage.setItem(openKey,JSON.stringify([...opened]))}catch{}
    }else if(!(preview&&id!=='secret'&&!toy.foil)&&!(earned&&opened.has(id)))return;
    returnFocus=id;
    const content=dialog.querySelector('#figure-content'),sequence=++revealSequence;
    const reveal=()=>{if(!dialog.open||sequence!==revealSequence)return;content.innerHTML='<div class="reveal-art '+(claim?'new-reveal':'')+'">'+art(toy)+'</div><div class="reveal-info"><span class="reveal-label">'+(preview?'Series preview':claim?'New collectible unlocked':id==='secret'?'Secret edition':'Collected')+'</span><h2 id="figure-title">'+toy.toy+'</h2><p>'+toy.lore+'</p><p class="reveal-subject">'+toy.name+'</p><button type="button" class="toy-button primary" id="close-figure">Back to collection</button></div>';dialog.querySelector('#close-figure')?.focus()};
    renderCollection();
    if(claim&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      content.innerHTML='<div class="unbox-motion">'+box(toy,true)+'</div><div class="reveal-info"><h2 id="figure-title">Opening your box…</h2><p>Meet your new Little Wanderer.</p><button type="button" class="toy-button" id="close-figure">Close</button></div>';
      dialog.showModal();setTimeout(reveal,650);
    }else{dialog.showModal();reveal();}
  }
  if(dialog){
    document.querySelector('main').addEventListener('click',e=>{const b=e.target.closest('[data-open],[data-view]');if(b)show(b.dataset.open||b.dataset.view,!!b.dataset.open)});
    dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('#close-figure'))dialog.close()});
    dialog.addEventListener('close',()=>{if(returnFocus)document.querySelector('[data-view="'+returnFocus+'"]')?.focus()});
  }
  const counter=document.querySelector('#collection-link-count');if(counter){const s=state();counter.textContent=s.ready?s.ready+' to open':s.count+'/5';}
  window.StudyCollection={subjects,state,complete,subjectPanel,renderCollection};
  renderCollection();
})();

