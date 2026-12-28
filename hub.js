(() => {
 const set=(id,v)=>document.getElementById(id).textContent=v;let xp=0,streak=0,done=0;
 for(const subject of [{id:'writing',key:'midterm-survival-sections-v2',legacy:'midterm-survival-sections-v1',sections:7,label:'sections'},{id:'marketing',key:'midterm-survival-marketing-v1',sections:4,label:'weeks'},{id:'finance',key:'midterm-survival-finance-v1',sections:5,label:'sections'}]){
 let hardCompleted=0,easyCompleted=0,started=false;
 for(const mode of ['hard','easy']){
  try{
   const key=mode==='hard'?subject.key:'midterm-survival-'+subject.id+'-easy-v1',current=localStorage.getItem(key),old=mode==='hard'&&!current&&!!subject.legacy;
   const raw=JSON.parse(current??(old?localStorage.getItem(subject.legacy):null)??'[]'),per=mode==='hard'?15:8;
   const saved=subject.id==='writing'&&Array.isArray(raw)&&[5,6].includes(raw.length)?[...raw,...Array.from({length:subject.sections-raw.length},()=>({index:0,score:0,selected:null,bestScore:null}))]:raw;
   if(!Array.isArray(saved)||saved.length!==subject.sections||!saved.every(p=>p&&Number.isInteger(p.index)&&p.index>=0&&p.index<=per&&Number.isInteger(p.score)&&p.score>=0&&p.score<=per))continue;
   const bound=(n,max)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
   const completed=old?0:saved.filter(p=>p.bestScore!=null).length;
   xp+=saved.reduce((sum,p)=>sum+bound(old?Math.max(p.score,p.bestScore??0):p.bestScore??Math.max(p.score,p.priorBest??0),per),0)*10;
   streak=Math.max(streak,...saved.map(p=>Math.max(bound(p.bestStreak,per),bound(p.recordStreak,per))));
   started ||= saved.some(p=>p.index>0||p.selected!=null||p.bestScore!=null);
   if(mode==='hard')hardCompleted=completed;else easyCompleted=completed;
  }catch{}
 }
 const completed=Math.max(hardCompleted,easyCompleted);
 if(completed===subject.sections)done++;
 set(subject.id+'-status','Easy '+easyCompleted+'/'+subject.sections+' · Hard '+hardCompleted+'/'+subject.sections);
 document.getElementById(subject.id+'-fill').style.width=completed/subject.sections*100+'%';
 document.getElementById(subject.id+'-track').setAttribute('aria-valuenow',completed);
 set(subject.id+'-start',completed===subject.sections?'Review quiz':started?'Resume quiz':'Start quiz');
 }
 set('xp',xp+(window.StudyXP?.total()||0));set('streak',streak);set('done',done+'/5');
})();

