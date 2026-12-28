const root=document.querySelector('#quiz'),share=document.querySelector('#share'),main=document.querySelector('main');
const subject=['finance','marketing'].includes(main.dataset.subject)?main.dataset.subject:'writing';
const subjectName={writing:'Applied Academic Writing',marketing:'Introduction to Digital Marketing',finance:'Financial Literacy'}[subject];
const hardKey=subject==='writing'?'midterm-survival-sections-v2':'midterm-survival-'+subject+'-v1';
const keys={hard:hardKey,easy:'midterm-survival-'+subject+'-easy-v1'};
const modeKey='midterm-survival-'+subject+'-mode-v1';
const easyIndices={finance:Array.from({length:5},()=>[0,1,2,3,4,5,6,7]),writing:[[0,1,2,3,4,5,6,9],[0,1,2,3,4,6,10,13],[0,1,2,3,4,5,7,9],[0,1,2,3,4,5,7,10],[0,1,2,3,4,5,8,9],[0,1,2,3,4,6,8,11],[1,2,3,4,6,7,11,12]],marketing:[[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7],[0,1,2,4,5,6,7,8],[0,1,2,3,4,5,6,7]]};
const banks={};
for(const level of ['easy','hard'])banks[level]=chapters.map(([topic,emoji,items],section)=>({topic,emoji,questions:(level==='easy'?easyIndices[subject][section]:items.map((_,i)=>i)).map(i=>{const [question,options,answer,why]=items[i];return{id:section+'-'+i,question,options,answer,why,hint:gameHints[subject][section][i]}})}));
const fresh=()=>({index:0,selected:null,score:0,streak:0,bestStreak:0,finished:false,bestScore:null,recordStreak:0,assisted:0,hintLevel:0,hinted:false,wrong:[]});
const saved={easy:banks.easy.map(fresh),hard:banks.hard.map(fresh)};
for(const level of ['easy','hard']){
 try{
  const current=localStorage.getItem(keys[level]);
  const legacy=level==='hard'&&subject==='writing'&&!current?localStorage.getItem('midterm-survival-sections-v1'):null;
  let raw=JSON.parse(current??legacy??'null');
  // Append the new lesson without changing existing question IDs or section records.
  if(subject==='writing'&&Array.isArray(raw)&&[5,6].includes(raw.length))raw=[...raw,...Array.from({length:banks[level].length-raw.length},fresh)];
  if(Array.isArray(raw)&&raw.length===banks[level].length&&raw.every((p,i)=>p&&Number.isInteger(p.index)&&p.index>=0&&p.index<=banks[level][i].questions.length&&Number.isInteger(p.score)&&p.score>=0&&p.score<=banks[level][i].questions.length)){
    saved[level]=raw.map((p,i)=>({...fresh(),...p,wrong:Array.isArray(p.wrong)?p.wrong.filter(j=>Number.isInteger(j)&&j>=0&&j<banks[level][i].questions.length):[],...(legacy?{finished:p.index===banks[level][i].questions.length,bestScore:null,recordStreak:Math.max(p.recordStreak??0,p.bestStreak??0),priorBest:p.bestScore??0}:{})}));
  }
 }catch{}
}
for(const level of ['easy','hard'])saved[level].forEach((p,i)=>p.wrong.forEach(j=>{const q=banks[level][i].questions[j];if(q)StudyMemory.importWrong(subject,level,q.id)}));
window.StudyFocus.initialize(subject);
let mode=saved.hard.some(p=>p.index>0||p.selected!==null||p.bestScore!==null)?'hard':'easy';
try{const remembered=localStorage.getItem(modeKey);if(remembered==='easy'||remembered==='hard')mode=remembered}catch{}
let lessons=banks[mode],progress=saved[mode],active=null;
window.StudyQuiz={subject,keys,get mode(){return mode},get progress(){return progress},banks,menu,subjectName};
function save(level=mode,notify=true){try{localStorage.setItem(keys[level],JSON.stringify(saved[level]));if(notify)window.dispatchEvent(new Event('quiz-progress-saved'))}catch{}}
function setMode(level){if(!banks[level])return;mode=level;lessons=banks[mode];progress=saved[mode];try{localStorage.setItem(modeKey,mode)}catch{}main.dataset.mode=mode;menu(true);window.dispatchEvent(new Event('quiz-mode-changed'))}
function modePicker(){return '<div class="mode-picker" role="group" aria-label="Quiz difficulty">'+['easy','hard'].map(level=>'<button type="button" class="mode-card" data-mode="'+level+'" aria-pressed="'+(mode===level)+'"><b>'+(level==='easy'?'Easy mode':'Hard mode')+(mode===level?' <span aria-hidden="true">✓</span>':'')+'</b><span class="mode-count">'+banks[level].reduce((n,l)=>n+l.questions.length,0)+' questions total</span><small>'+(level==='easy'?'8 core questions per section':'All 15 questions per section')+'</small><small>'+saved[level].filter(p=>p.bestScore!=null).length+'/'+banks[level].length+' sections done</small></button>').join('')+'</div><p class="mode-note">Separate progress for each mode. Complete either mode to earn your collectible. Hard mode also earns a Gold Edition.</p>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hintPanel(p,q){const h=q.hint;return '<div class="assist"><button type="button" id="hint" class="hint-button" aria-expanded="'+!!p.hintLevel+'"><span aria-hidden="true">💡</span><span class="hint-verb">'+(p.hintLevel?'Hide hint':'Need a hint?')+'<small>Get help without losing XP</small></span><span aria-hidden="true">'+(p.hintLevel?'−':'+')+'</span></button>'+(p.hintLevel?'<div class="hint-content"><p>'+esc(h[1])+'</p>'+(p.hintLevel===2?'<div class="clue-detail"><b>For example:</b> '+esc(h[2])+'</div>':'<button type="button" class="second-hint" id="second">Still stuck? Show an example</button>')+'</div>':'')+'</div>'}
function shareUrl(msg){return 'https://t.me/share/url?url='+encodeURIComponent(location.href.split('#')[0])+'&text='+encodeURIComponent(msg)}
share.href=shareUrl('Midterm survival! Try this '+subjectName+' revision quiz 📚');
function stat(symbol,value,label,cls=''){return '<div class="stat '+cls+'"><span class="symbol" aria-hidden="true">'+symbol+'</span><div><b>'+value+'</b><small>'+label+'</small></div></div>'}
function focusHeading(){const heading=root.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}window.scrollTo(0,0)}
function bind(id,fn){root.querySelector('#'+id).onclick=fn}
function menu(focus=false){
  document.querySelector("main").dataset.quizView="menu";
  active=null;main.dataset.mode=mode;
  const completed=progress.filter(p=>p.bestScore!==null).length;
  const score=progress.reduce((sum,p)=>sum+(p.bestScore??Math.max(p.score,p.priorBest??0)),0);
  const best=Math.max(...progress.map(p=>Math.max(p.recordStreak,p.bestStreak)));
  const total=lessons.reduce((sum,l)=>sum+l.questions.length,0);
  const colors=['#e9dfff','#fff0cd','#dff4e7','#ffe2ef','#dceeff','#f3e5d3','#e1edf9'];
  const last=window.StudyFocus.last(subject);
  root.innerHTML=(last?'<button id="continue-section" class="continue-section"><span><b>Continue studying</b><small>'+esc(banks[last.mode][last.section].topic)+' · '+(last.mode==='easy'?'Easy':'Hard')+'</small></span><span aria-hidden="true">→</span></button>':'')+modePicker()+'<div class="stats">'+stat('⚡',score*10,'Best total XP','xp')+stat('🔥',best,'Best streak','fire')+stat('📚',completed+'/'+lessons.length,'Completed','best')+'</div><div class="menu-title"><h2>Choose a section</h2><span>'+lessons[0].questions.length+' questions each</span></div><div class="section-list">'+lessons.map((l,i)=>{
    const p=progress[i],started=p.index>0||p.selected!==null;
    const detail=p.bestScore!==null?'Best: '+p.bestScore+'/'+l.questions.length+(p.finished?'':' · In progress'):started?(p.index+(p.selected!==null?1:0))+'/'+l.questions.length+' answered':'Not started';
    const action=p.finished?'Results':started?'Resume':'Start';
    return '<button class="section-button" data-section="'+i+'"><span class="section-icon" style="--tint:'+colors[i]+'" aria-hidden="true">'+l.emoji+'</span><span class="section-info"><b>'+l.topic+'</b><small>'+detail+'</small></span><span class="section-action">'+action+'</span></button>'
  }).join('')+'</div><p class="score-note">Earn 10 XP for each correct answer. Keep getting answers right to build your streak!</p>'+(completed===lessons.length?'<div class="overview-end"><div><strong>All sections complete! 🎉</strong><br>Best total: '+score+'/'+total+' · '+score*10+' XP</div><a target="_blank" rel="noopener noreferrer" id="totalShare">Share score</a></div>':'');
  root.innerHTML+=window.StudyTools?.menuHTML(subject)||'';root.innerHTML+=StudyCollection.subjectPanel(subject,saved.hard);window.StudyTools?.bindMenu();root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
  const resume=root.querySelector('#continue-section');if(resume)resume.onclick=()=>{setMode(last.mode);openSection(last.section)};
  root.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>openSection(Number(b.dataset.section)));
  const totalShare=root.querySelector('#totalShare');if(totalShare)totalShare.href=shareUrl('I finished '+subjectName+' ('+mode+' mode) with '+score+'/'+total+' and '+score*10+' XP! 💜');
  if(focus)focusHeading();
}
function openSection(i){active=i;window.StudyFocus.remember(subject,mode,i);progress[i].finished?result(true):render(true)}
function nav(){return '<div class="subnav"><button class="back" id="sections">All sections</button><span class="section-progress">'+(mode==='easy'?'Easy':'Hard')+' mode · Section '+(active+1)+' of '+lessons.length+'</span></div>'}
function render(focus=false){
  document.querySelector("main").dataset.quizView="question";
  const l=lessons[active],p=progress[active],q=l.questions[p.index],answered=p.selected!==null,total=l.questions.length;window.StudyFocus.remember(subject,mode,active);
  if(p.finished||!q){result(focus);return}
  root.innerHTML=nav()+'<div class="stats">'+stat('⚡',p.score*10,'Section XP','xp')+stat('🔥',p.streak,'Streak','fire')+stat('💡',p.assisted,'Hints used','best')+'</div><div class="status"><span>Question '+(p.index+1)+' of '+total+'</span><span>'+p.score+' correct</span></div><div class="track" role="progressbar" aria-label="Section progress" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+(p.index+(answered?1:0))+'"><div class="bar" style="width:'+((p.index+(answered?1:0))/total*100)+'%"></div></div><article class="card"><span class="topic">'+l.emoji+' '+l.topic+'</span>'+window.StudyFocus.bookmarkHTML(subject,q.id)+'<h2 tabindex="-1">'+esc(q.question)+'</h2>'+(!answered?hintPanel(p,q):'')+'<div class="options">'+q.options.map((opt,i)=>'<button class="option '+(answered&&i===q.answer?'correct':answered&&i===p.selected?'wrong':'')+'" data-option="'+i+'" '+(answered?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(opt)+'</span>'+(answered&&i===q.answer?'<span class="check" aria-label="Correct">✓</span>':answered&&i===p.selected?'<span class="check" aria-label="Incorrect">✕</span>':'')+'</button>').join('')+'</div>'+(answered?'<div class="feedback '+(p.selected===q.answer?'':'bad')+'" role="status"><strong>'+(p.selected===q.answer?(p.streak>=3?'On fire! 🔥 '+p.streak+' in a row!':'Correct!')+' <span class="reward">+10 XP</span>':'Not quite. Here is why:')+'</strong></div>'+window.StudyFocus.explanation(subject,q):'')+'<button class="next" id="next" '+(answered?'':'disabled')+'>'+(p.index===total-1?'See section results':'Next question')+'</button></article>';
  bind('sections',()=>menu(true));window.StudyFocus.bindBookmarks(root,subject);
  const hint=root.querySelector('#hint');if(hint)hint.onclick=()=>{if(p.hintLevel){p.hintLevel=0}else{p.hintLevel=1;if(!p.hinted){p.hinted=true;p.assisted++}}save();render();root.querySelector('#hint').focus({preventScroll:true})};
  const second=root.querySelector('#second');if(second)second.onclick=()=>{p.hintLevel=2;save();render();root.querySelector('#hint').focus({preventScroll:true})};
  root.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{
    if(p.selected!==null)return;
    p.selected=Number(b.dataset.option);StudyMemory.record(subject,mode,q.id,p.selected===q.answer);window.StudyFocus.review(subject,q.id,p.selected===q.answer);
    if(p.selected===q.answer){window.StudyFocus.sound();p.score++;p.streak++;p.bestStreak=Math.max(p.bestStreak,p.streak)}else {p.streak=0;if(!p.wrong.includes(p.index))p.wrong.push(p.index)}
    save();render();root.querySelector('#next').focus({preventScroll:true});root.querySelector('.feedback').scrollIntoView({block:'nearest',behavior:'auto'});
  });
  bind('next',()=>{if(p.selected===null)return;p.index++;p.selected=null;p.hintLevel=0;p.hinted=false;if(p.index===total){p.finished=true;p.bestScore=Math.max(p.bestScore??0,p.score);p.recordStreak=Math.max(p.recordStreak,p.bestStreak);save();result(true)}else{save();render(true)}});
  if(focus)focusHeading();
}
function reviewHtml(p,l){return p.wrong.length?'<div class="review"><h3>Review your mistakes</h3>'+p.wrong.map(i=>{const q=l.questions[i];return '<details><summary>'+esc(q.question)+'</summary><p><strong>Answer:</strong> '+esc(q.options[q.answer])+'</p><p>'+esc(q.why)+'</p><p><strong>Example:</strong> '+esc(q.hint[2])+'</p></details>'}).join('')+'</div>':''}
function result(focus=false){
  document.querySelector("main").dataset.quizView="result";
  const l=lessons[active],p=progress[active],total=l.questions.length;
  const rank=p.score===total?'Great work! All correct. ✨':p.score>=Math.ceil(total*.7)?'Looking good! 😎':'Practice makes progress 🌱';
  root.innerHTML=nav()+'<article class="card result"><div class="result-emoji">🎉</div><h2>'+l.topic+' complete!</h2><div class="score">'+p.score+'/'+total+'</div><h2>'+rank+'</h2><div class="stats">'+stat('⚡',p.score*10,'XP earned','xp')+stat('🔥',p.bestStreak,'Best streak','fire')+stat('🏆',(p.bestScore??p.score)+'/'+total,'Best score','best')+'</div>'+reviewHtml(p,l)+(active<lessons.length-1?'<button class="next" id="nextLesson">Next section</button><button class="secondary" id="retry">Retry this section</button>':'<button class="next" id="allResults">All sections & results</button><button class="secondary" id="retry">Retry this section</button>')+'<a class="share" target="_blank" rel="noopener noreferrer" id="scoreShare">Share score on Telegram</a></article>';
  if(StudyCollection.state(subject,saved.hard).unlocked[StudyCollection.subjects.findIndex(s=>s.id===subject)]){root.innerHTML=root.innerHTML.replace('<button class="next"',StudyCollection.subjectPanel(subject,saved.hard,true)+'<button class="next"');}
  bind('sections',()=>menu(true));bind('retry',()=>{progress[active]={...fresh(),bestScore:p.bestScore,recordStreak:p.recordStreak,priorBest:p.priorBest};save();render(true)});
  if(active<lessons.length-1)bind('nextLesson',()=>openSection(active+1));else bind('allResults',()=>menu(true));
  root.querySelector('#scoreShare').href=shareUrl('I got '+p.score+'/'+total+' in '+l.topic+' ('+mode+' mode) with '+p.score*10+' XP! Try Midterm Survival 💜');
  if(focus)focusHeading();
}
if(new URLSearchParams(location.search).get("demo")==="rewards"){document.querySelector("main").dataset.quizView="demo";share.href='https://t.me/share/url?url='+encodeURIComponent(location.origin+location.pathname)+'&text='+encodeURIComponent('Try this '+subjectName+' quiz! 📚');location.replace('collection.html?demo=rewards')}else{save('hard',false);save('easy',false);menu();const requestedTool=new URLSearchParams(location.search).get('tool');if(requestedTool&&window.StudyTools.launch(requestedTool)){history.replaceState(null,'',location.pathname+location.hash)}const resume=new URLSearchParams(location.search).get('resume')==='1'?window.StudyFocus.last(subject):null;if(resume){setMode(resume.mode);openSection(resume.section);history.replaceState(null,'',location.pathname+location.hash)}}



