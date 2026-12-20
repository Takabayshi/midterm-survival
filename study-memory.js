/* Local, question-level practice history. Stable IDs refer to the unchanged hard bank. */
(() => {
 const subjects=['writing','marketing','finance'];
 const key=s=>'midterm-survival-'+s+'-practice-v1';
 function read(s){try{const d=JSON.parse(localStorage.getItem(key(s))||'{}');return {easy:d.easy||{},hard:d.hard||{},mock:Array.isArray(d.mock)?d.mock:[],calc:d.calc||{right:0,total:0}}}catch{return {easy:{},hard:{},mock:[],calc:{right:0,total:0}}}}
 function write(s,d){try{localStorage.setItem(key(s),JSON.stringify(d));return true}catch{return false}}
 function record(s,mode,id,correct){const d=read(s),r=d[mode][id]||{n:0,wrong:0,last:null,mastered:false};r.n=Math.min(10000,r.n+1);if(!correct)r.wrong=Math.min(r.n,r.wrong+1);if(correct&&r.last===false)r.mastered=true;r.last=correct;r.at=Date.now();d[mode][id]=r;write(s,d);window.dispatchEvent(new CustomEvent('study-attempt',{detail:{subject:s,mode}}))}
 function importWrong(s,mode,id){const d=read(s);if(!d[mode][id]){d[mode][id]={n:0,wrong:0,last:false,mastered:false,at:0};write(s,d)}}
 function missed(s){const d=read(s),all={};for(const m of ['easy','hard'])for(const [id,r] of Object.entries(d[m])){const old=all[id];if(!old||r.at>old.at)all[id]={...r,mode:m};else if(r.at===old.at&&r.last===false)all[id]={...r,mode:m}}return Object.entries(all).filter(([,r])=>r.last===false).map(([id])=>id)}
 function answerStats(s){const d=read(s);return Object.values(d.easy).concat(Object.values(d.hard)).reduce((a,r)=>({n:a.n+r.n,wrong:a.wrong+r.wrong,mastered:a.mastered+(r.mastered?1:0)}),{n:0,wrong:0,mastered:0})}
 function mock(s,score,total){const d=read(s);d.mock=[{score,total,at:Date.now()},...d.mock].slice(0,10);write(s,d)}
 function calc(s,correct){const d=read(s);d.calc.total++;if(correct)d.calc.right++;write(s,d)}
 window.StudyMemory={subjects,key,read,write,record,importWrong,missed,answerStats,mock,calc};
})();
