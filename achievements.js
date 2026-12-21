(() => {
 const host=document.querySelector('#achievements');if(!host||new URLSearchParams(location.search).get('demo')==='rewards')return;
 const mem=window.StudyMemory,collection=window.StudyCollection,states=collection.state();
 let xp=0,streak=0,perfect=0,finished=0,reviewed=0,mock=0;
 for(const s of collection.subjects){if(!s.href)continue;for(const mode of ['hard','easy']){try{const a=JSON.parse(localStorage.getItem(mode==='hard'?s.key:'midterm-survival-'+s.id+'-easy-v1')||'[]');for(const p of a){xp+=Math.max(p.bestScore||0,p.score||0)*10;streak=Math.max(streak,p.bestStreak||0,p.recordStreak||0);if(p.bestScore!=null)finished++;if(p.bestScore===(mode==='hard'?15:8))perfect++}}catch{}}reviewed+=mem.answerStats(s.id).mastered;mock+=mem.read(s.id).mock.length}
 xp+=window.StudyXP?.total()||0;
 const badges=[['🌱','First steps','Earn your first 10 XP',xp>=10],['🔥','On a roll','Reach a 5-answer streak',streak>=5],['⭐','Perfect practice','Get every question right in a section',perfect>0],['↻','Comeback','Correct a previous mistake',reviewed>0],['📝','Exam explorer','Finish a mock test',mock>0],['🎁','Box collector','Complete one full subject',states.count>0],['📚','Dedicated learner','Finish 10 quiz sections',finished>=10],['✦','All five worlds','Complete all five subjects',states.count===5]];
 host.hidden=false;host.innerHTML='<h2>Achievements</h2><div class="achievement-grid">'+badges.map(([icon,name,detail,earned])=>'<div class="achievement '+(earned?'':'locked')+'"><span class="award-icon" aria-hidden="true">'+(earned?icon:'🔒')+'</span><b>'+name+'</b><small>'+detail+'</small><small>'+ (earned?'Earned':'Locked')+'</small></div>').join('')+'</div>';
})();

