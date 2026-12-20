/* Rewards are derived from the original browser-local quiz records, not from new counters. */
(() => {
  const subjects=[
    {id:'writing',name:'Applied Academic Writing',toy:'The Storykeeper',key:'midterm-survival-sections-v2',sections:5,questions:15,href:'writing.html',kind:'story',prop:'BOOK',icon:'▤'},
    {id:'ai',name:'AI in Office Application and Business',toy:'The Little Inventor',key:'midterm-survival-ai-v1',sections:null,questions:null,href:null,kind:'inventor',prop:'IDEA',icon:'✦'},
    {id:'finance',name:'Financial Literacy',toy:'The Coin Gardener',key:'midterm-survival-finance-v1',sections:null,questions:null,href:null,kind:'gardener',prop:'COIN',icon:'●'},
    {id:'marketing',name:'Introduction to Digital Marketing',toy:'The Signal Scout',key:'midterm-survival-marketing-v1',sections:4,questions:15,href:'marketing.html',kind:'scout',prop:'SIGNAL',icon:'◈'},
    {id:'philosophy',name:'Moral Philosophy',toy:'The Quiet Thinker',key:'midterm-survival-philosophy-v1',sections:null,questions:null,href:null,kind:'thinker',prop:'MOON',icon:'☾'}
  ];
  const secret={id:'secret',name:'Finish all five subjects',toy:'The Nightlight',kind:'secret',prop:'STAR',icon:'✧'};
  function complete(subject,override){
    if(!subject?.sections||!subject.questions)return false;
    try{
      const data=override??JSON.parse(localStorage.getItem(subject.key)||'null');
      return Array.isArray(data)&&data.length===subject.sections&&data.every(p=>p&&Number.isInteger(p.bestScore)&&p.bestScore>=0&&p.bestScore<=subject.questions&&Number.isInteger(p.index)&&p.index>=0&&p.index<=subject.questions);
    }catch{return false}
  }
  function state(overrideId,overrideProgress){
    const unlocked=subjects.map(s=>complete(s,s.id===overrideId?overrideProgress:undefined));
    return {unlocked,count:unlocked.filter(Boolean).length,secret:unlocked.every(Boolean)};
  }
  function figurine(toy){
    return '<div class="toy-figure" aria-hidden="true"><i class="toy-floor"></i><i class="toy-foot left"></i><i class="toy-foot right"></i><i class="toy-body"></i><i class="toy-arm left"></i><i class="toy-arm right"></i><i class="toy-head"></i><i class="toy-hair"></i><i class="toy-hat"></i><i class="toy-ear left"></i><i class="toy-ear right"></i><i class="toy-face"><i class="toy-eye left"></i><i class="toy-eye right"></i><i class="toy-blush left"></i><i class="toy-blush right"></i><i class="toy-mouth"></i></i><i class="toy-charm">'+toy.icon+'</i></div>';
  }
  function card(toy,unlocked,preview=false,showAction=true){
    const mystery=toy.id==='secret'&&!unlocked;
    const status=unlocked?(preview?'PREVIEW':'Collected'):mystery?'Mystery':toy.href?'Locked':'Coming soon';
    const art=mystery?'<div class="mystery-box" aria-hidden="true"><span>?</span></div>':figurine(toy);
    const label=mystery?'Secret collectible':toy.toy;
    const detail=mystery?'Complete all five subjects to reveal it.':toy.id==='secret'?'All five subjects complete!':toy.name;
    const action=!unlocked&&toy.href&&!preview&&showAction?'<a class="toy-action" href="'+toy.href+'">Practice subject →</a>':'';
    return '<article class="toy-card '+(unlocked?'is-unlocked':'is-locked')+' '+(mystery?'mystery':toy.kind)+'"><div class="toy-stage"><span class="toy-status">'+status+'</span>'+art+(unlocked?'<span class="toy-shine" aria-hidden="true">✧</span>':'')+'</div><div class="toy-info"><h3>'+label+'</h3><p>'+detail+'</p>'+action+'</div></article>';
  }
  function subjectPanel(id,progress,mini=false){
    const subject=subjects.find(s=>s.id===id);if(!subject)return '';
    const s=state(id,progress),unlocked=s.unlocked[subjects.indexOf(subject)];
    return '<section class="collectible-panel'+(mini?' is-mini':'')+'" aria-label="Subject collectible"><div class="collectible-panel-heading"><div><h2>'+ (unlocked?'Collectible unlocked!':'Your subject collectible')+'</h2><p>'+(unlocked?'You finished every section. Your collectible is yours!':'Finish every section to collect '+subject.toy+'. No perfect score needed.')+'</p></div><a class="collection-link" href="collection.html">Collection · '+s.count+'/5 →</a></div>'+card(subject,unlocked,false,false)+(s.secret?'<a class="secret-notice" href="collection.html">✦ Your secret collectible is unlocked. Reveal it in your collection!</a>':'')+'</section>';
  }
  function renderCollection(){
    const target=document.querySelector('#collection-shelf');if(!target)return;
    const preview=new URLSearchParams(location.search).get('demo')==='rewards';
    const s=state();
    document.querySelector('#collection-count').textContent=s.count+'/5';
    document.querySelector('#collection-meter').style.width=s.count/5*100+'%';
    document.querySelector('#collection-meter-track').setAttribute('aria-valuenow',s.count);
    if(preview) document.querySelector('#demo-note').hidden=false;
    target.innerHTML=subjects.map((subject,i)=>card(subject,preview||s.unlocked[i],preview)).join('')+card(secret,s.secret);
    const status=document.querySelector('#secret-state');status.textContent=s.secret?'Secret unlocked!':'Secret locked · '+(5-s.count)+' subject'+(5-s.count===1?'':'s')+' left';
    document.querySelector('#collection-caption').textContent=s.secret?'Your collection is complete. Congratulations!':'One collectible per completed subject. Finish all five to unlock the mystery.';
  }
  const counter=document.querySelector('#collection-link-count');if(counter)counter.textContent=state().count+'/5';
  window.StudyCollection={subjects,state,complete,subjectPanel,renderCollection};
  renderCollection();
})();