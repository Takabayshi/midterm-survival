/* Private browser-only study habits. This is separate from graded quizzes and analytics. */
(() => {
 const prefix='midterm-survival-',subjects=['writing','marketing','finance'];
 const meta={writing:{name:'Applied Academic Writing',count:5},marketing:{name:'Introduction to Digital Marketing',count:4},finance:{name:'Financial Literacy',count:5}};
 const key=s=>prefix+s+'-review-plan-v1',settingsKey=prefix+'study-preferences-v1',dailyKey=prefix+'daily-goal-v1',lastKey=prefix+'last-section-v1';
 const read=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v??f}catch{return f}};
 const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const validId=(s,id)=>subjects.includes(s)&&/^\d-\d{1,2}$/.test(id)&&Number(id.split('-')[0])<meta[s].count&&Number(id.split('-')[1])<15;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const get=s=>{const d=read(key(s),{});return {cards:d?.cards||{},marks:d?.marks||{}}};
 const preferences=()=>{const p=read(settingsKey,{});return {goal:[0,5,10,15,20,30].includes(p?.goal)?p.goal:0,sound:p?.sound===true}};
 const dateKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 function today(){const d=read(dailyKey,{});return d.date===dateKey()?{date:d.date,items:d.items||{}}:{date:dateKey(),items:{}}}
 function dailyCount(){return Object.keys(today().items).length}
 function markDaily(s,id){if(!validId(s,id))return;const d=today();d.items[s+':'+id]=true;put(dailyKey,d);window.dispatchEvent(new Event('study-focus-updated'))}
 const DAY=86400000,intervals=[1,3,7,14,30];
 function schedule(s,id,correct,now=Date.now()){
  if(!validId(s,id))return;
  const d=get(s),old=d.cards[id]||{step:0,due:0,at:0};let step=Math.max(0,Math.min(intervals.length,Number(old.step)||0)),due;
  if(!correct){step=0;due=now+10*60000}
  else if(old.at&&old.due>now&&step>0){due=old.due}
  else {due=now+intervals[Math.min(step,intervals.length-1)]*DAY;step=Math.min(step+1,intervals.length)}
  d.cards[id]={step,due,at:now};put(key(s),d);markDaily(s,id);
 }
 function initialize(s){if(!window.StudyMemory||!subjects.includes(s))return;const history=window.StudyMemory.read(s),d=get(s);let changed=false;for(const mode of ['easy','hard'])for(const [id,r] of Object.entries(history[mode]||{})){if(!validId(s,id)||d.cards[id]||(!r.n&&r.last!==false))continue;const at=Math.max(0,Number(r.at)||0),correct=r.last===true;const newer=history[mode==='easy'?'hard':'easy']?.[id];if(newer&&(newer.at||0)>at)continue;d.cards[id]={step:correct?1:0,due:at+(correct?DAY:0),at};changed=true}if(changed)put(key(s),d)}
 function due(s,now=Date.now()){return Object.entries(get(s).cards).filter(([id,r])=>validId(s,id)&&Number.isFinite(r.due)&&r.due<=now).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id)}
 function marked(s,id){return !!get(s).marks[id]?.on}
 function bookmarks(s){return Object.entries(get(s).marks).filter(([id,r])=>validId(s,id)&&r.on===true).sort((a,b)=>b[1].at-a[1].at).map(([id])=>id)}
 function toggle(s,id){if(!validId(s,id))return false;const d=get(s),on=!d.marks[id]?.on;d.marks[id]={on,at:Date.now()};put(key(s),d);return on}
 function bookmarkHTML(s,id){return '<button type="button" class="bookmark-control" data-bookmark="'+esc(id)+'" aria-pressed="'+marked(s,id)+'" aria-label="'+(marked(s,id)?'Remove bookmark':'Bookmark question')+'">'+(marked(s,id)?'★ Saved':'☆ Save question')+'</button>'}
 function bindBookmarks(container,s){container.querySelectorAll('[data-bookmark]').forEach(b=>b.onclick=()=>{const on=toggle(s,b.dataset.bookmark);b.textContent=on?'★ Saved':'☆ Save question';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Remove bookmark':'Bookmark question')})}
 function remember(s,mode,section){if(!subjects.includes(s)||!['easy','hard'].includes(mode)||!Number.isInteger(section)||section<0||section>=meta[s].count)return;put(lastKey,{subject:s,mode,section,at:Date.now()})}
 function last(s){const d=read(lastKey,null);if(!d||!subjects.includes(d.subject)||s&&d.subject!==s||!['easy','hard'].includes(d.mode)||!Number.isInteger(d.section)||d.section<0||d.section>=meta[d.subject].count)return null;return d}
 let audioContext;
 function sound(kind='correct'){if(!preferences().sound)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioContext=audioContext||new Audio();if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});const now=audioContext.currentTime;const tones=kind==='box'?[523,659,784]:[660,880];tones.forEach((freq,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain(),t=now+i*.10;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0.001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+.13);osc.connect(gain);gain.connect(audioContext.destination);osc.start(t);osc.stop(t+.14)})}catch{}}
 function goalHTML(){const p=preferences(),count=dailyCount();return '<details class="focus-preferences"><summary>Daily goal &amp; preferences'+(p.goal?' · '+Math.min(count,p.goal)+'/'+p.goal:'')+'</summary><div class="focus-prefs-body"><label>Daily study goal <select data-goal>'+[0,5,10,15,20,30].map(v=>'<option value="'+v+'" '+(p.goal===v?'selected':'')+'>'+(v?v+' questions':'Off')+'</option>').join('')+'</select></label><div class="daily-meter" '+(!p.goal?'hidden':'')+'><span data-daily-label>'+(count>=p.goal?'Goal reached!':count+' of '+p.goal+' questions studied today')+'</span><div class="tool-meter"><i style="width:'+(p.goal?Math.min(100,count/p.goal*100):0)+'%"></i></div></div><label class="sound-label"><input type="checkbox" data-sound '+(p.sound?'checked':'')+'> Gentle sounds for correct answers and unboxing</label><p>Goals count unique questions studied today, including flashcards. No penalty for missing a day.</p></div></details>'}
 function bindPreferences(container){for(const select of container.querySelectorAll('[data-goal]')){select.onchange=()=>{const p=preferences();p.goal=Number(select.value);put(settingsKey,p);refreshPrefs(container)}}for(const box of container.querySelectorAll('[data-sound]')){box.onchange=()=>{const p=preferences();p.sound=box.checked;put(settingsKey,p);if(box.checked)sound();refreshPrefs(container)}}}
 function refreshPrefs(container){const p=preferences(),n=dailyCount();for(const el of container.querySelectorAll('.focus-preferences')){const summary=el.querySelector('summary');summary.textContent='Daily goal & preferences'+(p.goal?' · '+Math.min(n,p.goal)+'/'+p.goal:'');const meter=el.querySelector('.daily-meter');meter.hidden=!p.goal;meter.querySelector('[data-daily-label]').textContent=n>=p.goal?'Goal reached!':n+' of '+p.goal+' questions studied today';meter.querySelector('i').style.width=(p.goal?Math.min(100,n/p.goal*100):0)+'%'}}
 function explanation(s,q){const reason=String(q.why||'').trim(),short=reason.split(/(?<=[.!?])\s+/)[0]||reason,topic=Number(q.id.split('-')[0]);const detail=window.StudyNotes?.[s]?.[topic]?.[0]||'';return '<div class="explain-panel"><p class="explain-short"><b>Correct answer:</b> '+esc(q.options[q.answer])+'<br>'+esc(short)+'</p><details><summary>Explain in more detail</summary><p>'+esc(reason)+'</p>'+(detail?'<p><b>Topic reminder:</b> '+esc(detail)+'</p>':'')+'</details><details><summary>Show an example</summary><p>'+esc(q.hint?.[2]||'')+'</p></details></div>'}
 function initHub(){const place=document.querySelector('#focus-home');if(!place)return;const d=last();if(d){const link=document.getElementById(d.subject+'-start');if(link){link.href=d.subject+'.html?resume=1';link.textContent='Continue studying';link.setAttribute('aria-label','Continue studying '+meta[d.subject].name)}}place.innerHTML=goalHTML();bindPreferences(place)}
 window.StudyFocus={subjects,key,get,initialize,review:schedule,due,bookmarks,marked,toggle,bookmarkHTML,bindBookmarks,remember,last,sound,goalHTML,bindPreferences,explanation,dailyCount,preferences};
 document.addEventListener('DOMContentLoaded',initHub);
})();
