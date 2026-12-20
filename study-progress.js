/* Sharing is voluntary, with independent consent for each subject and difficulty. */
(() => {
 const config=window.QUIZ_DATABASE,quiz=window.StudyQuiz,host=document.querySelector('#progress-sharing');
 if(!config||!quiz||!host||new URLSearchParams(location.search).get('demo')==='rewards')return;
 const subject=quiz.subject,count=subject==='marketing'?4:5;
 const hardKey=subject==='writing'?'midterm-survival-share-v1':'midterm-survival-'+subject+'-share-v1';
 const keys={hard:hardKey,easy:'midterm-survival-'+subject+'-easy-share-v1'};
 const state={};
 for(const mode of ['hard','easy']){let setting=null;try{setting=JSON.parse(localStorage.getItem(keys[mode])||'null')}catch{}state[mode]={setting,lastSent:'',timer:null,sending:false,dirty:false,message:''}}
 host.hidden=false;
 host.innerHTML='<h2 id="share-mode-heading">Share your progress</h2><p id="share-mode-note"></p><form><label>Nickname<input maxlength="32" required placeholder="e.g. Little Wanderer"></label><button type="submit">Share my progress</button></form><button type="button" class="stop" hidden>Stop sharing</button><p role="status" class="sync-status"></p>';
 const form=host.querySelector('form'),name=form.querySelector('input'),stop=host.querySelector('.stop'),status=host.querySelector('.sync-status');
 function render(){const mode=quiz.mode,s=state[mode];host.querySelector('#share-mode-heading').textContent='Share '+(mode==='easy'?'Easy':'Hard')+' mode progress 💌';host.querySelector('#share-mode-note').textContent='Optional: share '+(mode==='easy'?'Easy':'Hard')+' mode scores and completed sections with the quiz administrator using a nickname. Each mode has its own sharing choice. Your quiz works without sharing.';name.value=s.setting?.nickname||'';stop.hidden=!s.setting?.enabled;form.querySelector('button').textContent=s.setting?.enabled?'Update nickname / sync now':'Share my progress';status.textContent=s.message}
 function message(mode,value){state[mode].message=value;if(quiz.mode===mode)status.textContent=value}
 function saveSettings(mode){try{localStorage.setItem(keys[mode],JSON.stringify(state[mode].setting));return true}catch{message(mode,'Sharing needs browser storage. Your local quiz is unchanged.');return false}}
 function snapshot(mode){
 const p=JSON.parse(localStorage.getItem(quiz.keys[mode])||'[]'),per=mode==='easy'?8:15;if(p.length!==count)return null;
 const bounded=(n,max)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
 const sections=p.map(s=>{const completed=s.bestScore!=null,answered=completed?per:bounded(Math.max(s.index+(s.selected!==null?1:0),s.priorBest||0),per);return {answered,score:bounded(completed?s.bestScore:Math.max(s.score||0,s.priorBest||0),answered),completed,best_streak:bounded(Math.max(s.bestStreak||0,s.recordStreak||0),per)}});
 const setting=state[mode].setting;return {device_id:setting.id,nickname:setting.nickname,answered:sections.reduce((a,s)=>a+s.answered,0),score:sections.reduce((a,s)=>a+s.score,0),completed:sections.filter(s=>s.completed).length,best_streak:Math.max(...sections.map(s=>s.best_streak)),sections,...(subject==='finance'?{mode}:mode==='easy'?{subject}:{})};
 }
 async function submit(mode){
 const s=state[mode];if(!s.setting?.enabled)return;if(s.sending){s.dirty=true;return}
 let payload;try{payload=snapshot(mode)}catch{return}if(!payload)return;
 const body=JSON.stringify(payload);if(body===s.lastSent)return;s.sending=true;message(mode,'Syncing progress…');
 const table=subject==='finance'?'finance_quiz_progress':mode==='easy'?'easy_quiz_progress':subject==='writing'?'quiz_progress':'marketing_progress';
 try{const res=await fetch(config.url+'/rest/v1/'+table,{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json',Prefer:'return=minimal'},body});if(!res.ok)throw Error('Sync failed');s.lastSent=body;if(s.setting?.enabled)message(mode,'Progress shared privately with the admin.')}
 catch{if(s.setting?.enabled)message(mode,'Not synced yet. Your quiz progress is still saved; tap sync to retry.')}
 finally{s.sending=false;if(s.dirty){s.dirty=false;queue(mode)}}
 }
 function queue(mode){const s=state[mode];clearTimeout(s.timer);if(s.setting?.enabled)s.timer=setTimeout(()=>submit(mode),1600)}
 form.addEventListener('submit',e=>{e.preventDefault();const mode=quiz.mode,s=state[mode],nickname=name.value.trim();if(!nickname)return;s.setting={id:s.setting?.id||crypto.randomUUID(),nickname,enabled:true};if(!saveSettings(mode)){s.setting.enabled=false;return}render();s.lastSent='';submit(mode)});
 stop.addEventListener('click',()=>{const mode=quiz.mode,s=state[mode];if(!s.setting)return;s.setting.enabled=false;clearTimeout(s.timer);saveSettings(mode);message(mode,'Future sharing stopped. Previously submitted records remain with the admin.');render()});
 window.addEventListener('quiz-progress-saved',()=>queue(quiz.mode));window.addEventListener('quiz-mode-changed',()=>{render();queue(quiz.mode)});window.addEventListener('online',()=>{queue('hard');queue('easy')});render();queue('hard');queue('easy');
})();
