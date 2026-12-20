const lessons=chapters.map(([topic,emoji,items])=>({topic,emoji,questions:items.map(([question,options,answer,why])=>({question,options,answer,why}))}));
const root=document.querySelector('#quiz'),share=document.querySelector('#share');
const storageKey='midterm-survival-sections-v2';
const fresh=()=>({index:0,selected:null,score:0,streak:0,bestStreak:0,finished:false,bestScore:null,recordStreak:0});
let progress=lessons.map(fresh),active=null;
try{
  const current=localStorage.getItem(storageKey);
  const raw=JSON.parse(current??localStorage.getItem('midterm-survival-sections-v1'));
  if(Array.isArray(raw)&&raw.length===lessons.length&&raw.every((p,i)=>p&&Number.isInteger(p.index)&&p.index>=0&&p.index<=lessons[i].questions.length&&Number.isInteger(p.score)&&p.score>=0&&p.score<=lessons[i].questions.length)) progress=current?raw:raw.map((p,i)=>({...p,finished:p.index===lessons[i].questions.length,bestScore:null,recordStreak:Math.max(p.recordStreak??0,p.bestStreak??0),priorBest:p.bestScore??0}));
}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(progress));window.dispatchEvent(new Event('quiz-progress-saved'))}catch{}}
function shareUrl(msg){return 'https://t.me/share/url?url='+encodeURIComponent(location.href.split('#')[0])+'&text='+encodeURIComponent(msg)}
share.href=shareUrl('Midterm survival! Try this English Writing revision quiz 📚');
function stat(symbol,value,label,cls=''){return '<div class="stat '+cls+'"><span class="symbol" aria-hidden="true">'+symbol+'</span><div><b>'+value+'</b><small>'+label+'</small></div></div>'}
function focusHeading(){const heading=root.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}window.scrollTo(0,0)}
function bind(id,fn){root.querySelector('#'+id).onclick=fn}
function menu(focus=false){
  document.querySelector("main").dataset.quizView="menu";
  active=null;
  const completed=progress.filter(p=>p.bestScore!==null).length;
  const score=progress.reduce((sum,p)=>sum+(p.bestScore??Math.max(p.score,p.priorBest??0)),0);
  const best=Math.max(...progress.map(p=>Math.max(p.recordStreak,p.bestStreak)));
  const total=lessons.reduce((sum,l)=>sum+l.questions.length,0);
  const colors=['#e9dfff','#fff0cd','#dff4e7','#ffe2ef','#dceeff'];
  root.innerHTML='<div class="stats">'+stat('⚡',score*10,'Best total XP','xp')+stat('🔥',best,'Best streak','fire')+stat('📚',completed+'/5','Completed','best')+'</div><div class="menu-title"><h2>Choose a section</h2><span>15 questions each</span></div><div class="section-list">'+lessons.map((l,i)=>{
    const p=progress[i],started=p.index>0||p.selected!==null;
    const detail=p.bestScore!==null?'Best: '+p.bestScore+'/'+l.questions.length+(p.finished?'':' · In progress'):started?(p.index+(p.selected!==null?1:0))+'/'+l.questions.length+' answered':'Not started';
    const action=p.finished?'Results':started?'Resume':'Start';
    return '<button class="section-button" data-section="'+i+'"><span class="section-icon" style="--tint:'+colors[i]+'" aria-hidden="true">'+l.emoji+'</span><span class="section-info"><b>'+l.topic+'</b><small>'+detail+'</small></span><span class="section-action">'+action+'</span></button>'
  }).join('')+'</div><p class="score-note">Earn 10 XP for each correct answer. Keep getting answers right to build your streak!</p>'+(completed===lessons.length?'<div class="overview-end"><div><strong>All sections complete! 🎉</strong><br>Best total: '+score+'/'+total+' · '+score*10+' XP</div><a target="_blank" rel="noopener noreferrer" id="totalShare">Share score</a></div>':'');
  root.innerHTML+=StudyCollection.subjectPanel('writing',progress);
  root.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>openSection(Number(b.dataset.section)));
  const totalShare=root.querySelector('#totalShare');if(totalShare)totalShare.href=shareUrl('I finished all five sections of Midterm Survival with '+score+'/'+total+' and '+score*10+' XP! 💜');
  if(focus)focusHeading();
}
function openSection(i){active=i;progress[i].finished?result(true):render(true)}
function nav(){return '<div class="subnav"><button class="back" id="sections">All sections</button><span class="section-progress">Section '+(active+1)+' of '+lessons.length+'</span></div>'}
function render(focus=false){
  document.querySelector("main").dataset.quizView="question";
  const l=lessons[active],p=progress[active],q=l.questions[p.index],answered=p.selected!==null,total=l.questions.length;
  if(p.finished||!q){result(focus);return}
  root.innerHTML=nav()+'<div class="stats">'+stat('⚡',p.score*10,'Section XP','xp')+stat('🔥',p.streak,'Streak','fire')+stat('🏆',p.bestStreak,'Best streak','best')+'</div><div class="status"><span>Question '+(p.index+1)+' of '+total+'</span><span>'+p.score+' correct</span></div><div class="track" role="progressbar" aria-label="Section progress" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+(p.index+(answered?1:0))+'"><div class="bar" style="width:'+((p.index+(answered?1:0))/total*100)+'%"></div></div><article class="card"><span class="topic">'+l.emoji+' '+l.topic+'</span><h2 tabindex="-1">'+q.question+'</h2><div class="options">'+q.options.map((opt,i)=>'<button class="option '+(answered&&i===q.answer?'correct':answered&&i===p.selected?'wrong':'')+'" data-option="'+i+'" '+(answered?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+opt+'</span>'+(answered&&i===q.answer?'<span class="check" aria-label="Correct">✓</span>':answered&&i===p.selected?'<span class="check" aria-label="Incorrect">✕</span>':'')+'</button>').join('')+'</div>'+(answered?'<div class="feedback '+(p.selected===q.answer?'':'bad')+'" role="status"><strong>'+(p.selected===q.answer?(p.streak>=3?'On fire! 🔥 '+p.streak+' in a row!':'Nice! You got it ✨')+' <span class="reward">+10 XP</span>':'Not quite — now you know! 💡')+'</strong>'+q.why+'</div>':'')+'<button class="next" id="next" '+(answered?'':'disabled')+'>'+(p.index===total-1?'See section results':'Next question')+'</button></article>';
  bind('sections',()=>menu(true));
  root.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{
    if(p.selected!==null)return;
    p.selected=Number(b.dataset.option);
    if(p.selected===q.answer){p.score++;p.streak++;p.bestStreak=Math.max(p.bestStreak,p.streak)}else p.streak=0;
    save();render();root.querySelector('#next').focus({preventScroll:true});root.querySelector('.feedback').scrollIntoView({block:'nearest',behavior:'auto'});
  });
  bind('next',()=>{if(p.selected===null)return;p.index++;p.selected=null;if(p.index===total){p.finished=true;p.bestScore=Math.max(p.bestScore??0,p.score);p.recordStreak=Math.max(p.recordStreak,p.bestStreak);save();result(true)}else{save();render(true)}});
  if(focus)focusHeading();
}
function result(focus=false){
  document.querySelector("main").dataset.quizView="result";
  const l=lessons[active],p=progress[active],total=l.questions.length;
  const rank=p.score===total?'Academic weapon! 🧠':p.score>=Math.ceil(total*.7)?'Looking good! 😎':'Practice makes progress 🌱';
  root.innerHTML=nav()+'<article class="card result"><div class="result-emoji">🎉</div><h2>'+l.topic+' complete!</h2><div class="score">'+p.score+'/'+total+'</div><h2>'+rank+'</h2><div class="stats">'+stat('⚡',p.score*10,'XP earned','xp')+stat('🔥',p.bestStreak,'Best streak','fire')+stat('🏆',(p.bestScore??p.score)+'/'+total,'Best score','best')+'</div>'+(active<lessons.length-1?'<button class="next" id="nextLesson">Next section</button><button class="secondary" id="retry">Retry this section</button>':'<button class="next" id="allResults">All sections & results</button><button class="secondary" id="retry">Retry this section</button>')+'<a class="share" target="_blank" rel="noopener noreferrer" id="scoreShare">Share score on Telegram</a></article>';
  if(StudyCollection.state('writing',progress).unlocked[StudyCollection.subjects.findIndex(s=>s.id==='writing')]){root.innerHTML=root.innerHTML.replace('<button class="next"',StudyCollection.subjectPanel('writing',progress,true)+'<button class="next"');}
  bind('sections',()=>menu(true));bind('retry',()=>{progress[active]={...fresh(),bestScore:p.bestScore,recordStreak:p.recordStreak,priorBest:p.priorBest};save();render(true)});
  if(active<lessons.length-1)bind('nextLesson',()=>openSection(active+1));else bind('allResults',()=>menu(true));
  root.querySelector('#scoreShare').href=shareUrl('I got '+p.score+'/'+total+' in '+l.topic+' with '+p.score*10+' XP! Try Midterm Survival 💜');
  if(focus)focusHeading();
}
if(new URLSearchParams(location.search).get("demo")==="rewards"){document.querySelector("main").dataset.quizView="demo";share.href='https://t.me/share/url?url='+encodeURIComponent(location.origin+location.pathname)+'&text='+encodeURIComponent("Try this English Writing quiz! 📚");location.replace('collection.html?demo=rewards')}else{save();menu();}

