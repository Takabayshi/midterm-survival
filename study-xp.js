/* One-time study rewards; independent of quiz scores. */
(() => {
 const key='midterm-survival-study-xp-v1', counts={writing:6,finance:5,marketing:4}, rates={notes:10,flash:5,review:15,mock:100};
 function value(id){const [subject,kind,item,...rest]=id.split(':');if(!counts[subject]||!rates[kind]||rest.length)return 0;
  if(kind==='mock')return item==='complete'?100:0;
  if(kind==='notes')return /^\d$/.test(item)&&+item<counts[subject]?10:0;
  const m=/^(\d)-(\d{1,2})$/.exec(item);return m&&+m[1]<counts[subject]&&+m[2]<15?rates[kind]:0;
 }
 function read(){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return new Set(Array.isArray(a)?a.filter(x=>typeof x==='string'&&value(x)):[])}catch{return new Set()}}
 function earn(subject,kind,item){const id=subject+':'+kind+':'+item,v=value(id),a=read();if(!v||a.has(id))return 0;try{a.add(id);localStorage.setItem(key,JSON.stringify([...a]));return v}catch{return 0}}
 window.StudyXP={key,read,value,earn,total:()=>[...read()].reduce((a,id)=>a+value(id),0),earned:(s,k,i)=>read().has(s+':'+k+':'+i)};
})();
