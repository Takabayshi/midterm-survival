/* Draft: no network requests until configured and opted in. */
(() => {
  const config = window.QUIZ_DATABASE;
  const host = document.querySelector('#progress-sharing');
  if (!config || !host || new URLSearchParams(location.search).get('demo') === 'rewards') return;
  const key = 'midterm-survival-marketing-share-v1';
  let setting;
  try { setting = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
  host.hidden=false;
  host.innerHTML = '<h2>Share your study progress 💌</h2><p>Optional: use a nickname to share Digital Marketing scores and completed sections with the quiz administrator. Your quiz works without sharing. Avoid using your full name.</p><form><label>Nickname<input maxlength="32" required placeholder="e.g. Campaign Bunny"></label><button type="submit">Share my progress</button></form><button type="button" class="stop" hidden>Stop sharing</button><p role="status" class="sync-status"></p>';
  const form=host.querySelector('form'),name=form.querySelector('input'),stop=host.querySelector('.stop'),status=host.querySelector('.sync-status');
  let lastSent='',timer=null,sending=false,dirty=false;
  function render(){name.value=setting?.nickname||'';stop.hidden=!setting?.enabled;form.querySelector('button').textContent=setting?.enabled?'Update nickname / sync now':'Share my progress';}
  function saveSettings(){try{localStorage.setItem(key,JSON.stringify(setting));return true}catch{status.textContent='Sharing needs browser storage. Your local quiz is unchanged.';return false}}
  function snapshot(){
    const p=JSON.parse(localStorage.getItem('midterm-survival-marketing-v1')||'[]');
    if(p.length!==4) return null;
    const bounded=(n,max)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
    const sections=p.map(s=>{
      const completed=s.bestScore!==null&&s.bestScore!==undefined;
      const answered=completed?15:bounded(Math.max(s.index+(s.selected!==null?1:0),s.priorBest||0),15);
      const score=bounded(completed?s.bestScore:Math.max(s.score||0,s.priorBest||0),answered);
      return {answered,score,completed,best_streak:bounded(Math.max(s.bestStreak||0,s.recordStreak||0),15)};
    });
    return {device_id:setting.id,nickname:setting.nickname,answered:sections.reduce((a,s)=>a+s.answered,0),score:sections.reduce((a,s)=>a+s.score,0),completed:sections.filter(s=>s.completed).length,best_streak:Math.max(...sections.map(s=>s.best_streak)),sections};
  }
  async function submit(){
    if(!setting?.enabled)return;
    if(sending){dirty=true;return}
    let payload;try{payload=snapshot()}catch{return}
    if(!payload)return;
    const body=JSON.stringify(payload);
    if(body===lastSent)return;
    sending=true;status.textContent='Syncing progress…';
    try{
      const res=await fetch(config.url+'/rest/v1/marketing_progress',{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json',Prefer:'return=minimal'},body});
      if(!res.ok)throw Error('Sync failed');
      lastSent=body;
      if(setting?.enabled)status.textContent='Progress shared privately with the admin.';
    }catch{if(setting?.enabled)status.textContent='Not synced yet. Your quiz progress is still saved; tap sync to retry.'}
    finally{sending=false;if(dirty){dirty=false;queue()}}
  }
  function queue(){clearTimeout(timer);if(setting?.enabled)timer=setTimeout(submit,1600)}
  form.addEventListener('submit',e=>{e.preventDefault();const nickname=name.value.trim();if(!nickname)return;setting={id:setting?.id||crypto.randomUUID(),nickname,enabled:true};if(!saveSettings()){setting.enabled=false;return}render();lastSent='';submit()});
  stop.addEventListener('click',()=>{setting.enabled=false;clearTimeout(timer);saveSettings();render();status.textContent='Future sharing stopped. Previously submitted records remain with the admin.'});
  window.addEventListener('quiz-progress-saved',queue);window.addEventListener('online',queue);render();if(setting?.enabled)queue();
})();
