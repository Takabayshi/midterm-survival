(() => {
 const set=(id,v)=>document.getElementById(id).textContent=v;
 let xp=0,streak=0,done=0;
 for(const subject of [{id:'writing',key:'midterm-survival-sections-v2',legacy:'midterm-survival-sections-v1',sections:5,label:'sections'},{id:'marketing',key:'midterm-survival-marketing-v1',sections:4,label:'weeks'}]){
  try {
   const current=localStorage.getItem(subject.key),old=!current&&!!subject.legacy;
   const saved=JSON.parse(current??(subject.legacy?localStorage.getItem(subject.legacy):null)??'[]');
   if(!Array.isArray(saved)||saved.length!==subject.sections||!saved.every(p=>p&&Number.isInteger(p.index)&&p.index>=0&&p.index<=15&&Number.isInteger(p.score)&&p.score>=0&&p.score<=15))continue;
   const bound=(n,max)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
   const completed=old?0:saved.filter(p=>p.bestScore!=null).length;
   xp+=saved.reduce((sum,p)=>sum+bound(old?Math.max(p.score,p.bestScore??0):p.bestScore??Math.max(p.score,p.priorBest??0),15),0)*10;
   streak=Math.max(streak,...saved.map(p=>Math.max(bound(p.bestStreak,15),bound(p.recordStreak,15))));
   if(completed===subject.sections)done++;
   set(subject.id+'-status',completed+'/'+subject.sections+' '+subject.label+' completed');
   document.getElementById(subject.id+'-fill').style.width=completed/subject.sections*100+'%';
   document.getElementById(subject.id+'-track').setAttribute('aria-valuenow',completed);
   set(subject.id+'-start',completed===subject.sections?'Review quiz':saved.some(p=>p.index>0||p.selected!=null||p.bestScore!=null)?'Resume quiz':'Start quiz');
  }catch{}
 }
 set('xp',xp);set('streak',streak);set('done',done+'/5');
})();