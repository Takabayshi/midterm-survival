(() => {
  try {
    const old = !localStorage.getItem('midterm-survival-sections-v2');
    const saved = JSON.parse(localStorage.getItem('midterm-survival-sections-v2') ?? localStorage.getItem('midterm-survival-sections-v1') ?? '[]');
    if (!Array.isArray(saved) || saved.length !== 5) return;
    const valid=saved.every(p=>p&&Number.isInteger(p.index)&&p.index>=0&&p.index<=15&&Number.isInteger(p.score)&&p.score>=0&&p.score<=15);
    if(!valid)return;
    const bound=(n,max)=>Math.max(0,Math.min(max,Math.floor(Number(n)||0)));
    const completed = old?0:saved.filter(p => p.bestScore !== null && p.bestScore !== undefined).length;
    const total = saved.reduce((sum,p)=>sum+bound(old?Math.max(p.score,p.bestScore??0):p.bestScore??Math.max(p.score,p.priorBest??0),15),0);
    const streak = Math.max(0,...saved.map(p=>Math.max(bound(p.bestStreak,15),bound(p.recordStreak,15))));
    const set=(id,value)=>document.getElementById(id).textContent=value;
    set('xp',total*10);set('streak',streak);set('done',(completed===5?1:0)+'/5');
    set('writing-status',completed+'/5 sections completed');
    document.getElementById('writing-fill').style.width=completed/5*100+'%';
    document.getElementById('writing-track').setAttribute('aria-valuenow',completed);
    set('writing-start',completed===5?'Review quiz':saved.some(p=>p.index>0||p.selected!=null||p.bestScore!=null)?'Resume quiz':'Start quiz');
  } catch {}
})();