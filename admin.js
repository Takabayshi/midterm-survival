(() => {
 const cfg=window.QUIZ_DATABASE,$=s=>document.querySelector(s);
 const login=$('#login'),dash=$('#dashboard'),form=$('#login-form'),msg=$('#login-status'),dataStatus=$('#data-status');
 let token=null,records=[],busy=false,expiration=0;
 const subjects={writing:{collectible:'The Storykeeper',total:105,count:7,view:'latest_quiz_progress',names:['Clauses','Sentence structures','Comparison paragraphs','Opinion paragraphs','Paragraph coherence','Problem and solution paragraphs','Academic Source Integration and Referencing Skills']},marketing:{collectible:'The Signal Scout',total:60,count:4,view:'latest_marketing_progress',names:['Digital Marketing & Funnel','Branding & Brand Positioning','Market Research & Customer Persona','Developing a Content Calendar']}};
 subjects.writingEasy={...subjects.writing,total:56,per:8,collectible:null,view:'latest_easy_quiz_progress',filter:'&subject=eq.writing'};subjects.marketingEasy={...subjects.marketing,total:32,per:8,collectible:null,view:'latest_easy_quiz_progress',filter:'&subject=eq.marketing'};subjects.writing.per=15;subjects.marketing.per=15;subjects.finance={collectible:'The Coin Gardener',total:75,count:5,per:15,view:'latest_finance_quiz_progress',filter:'&mode=eq.hard',names:['Budgeting & Financial Planning','Economic Activity & Business Cycle','CPI, Inflation & Recession','Credit, Debit & Student Credit Cards','Lines of Credit & Interest']};subjects.financeEasy={...subjects.finance,total:40,per:8,collectible:null,filter:'&mode=eq.easy'};let subject=subjects.writing;
 async function api(path,options={},auth=false){
   const headers={apikey:cfg.key,'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+token}:{}),...(options.headers||{})};
   const res=await fetch(cfg.url+path,{...options,headers,cache:'no-store'});
   const value=await res.json().catch(()=>null);
   if(!res.ok){const e=new Error(value?.msg||value?.message||value?.error_description||'Request failed. Please retry.');e.status=res.status;throw e}
   return value;
 }
 function lock(on){busy=on;form.querySelectorAll('button').forEach(b=>b.disabled=on)}
 function clean(){$('#question-insights').replaceChildren();$('#question-insight-status').textContent='';token=null;expiration=0;records=[];$('#rows').replaceChildren();dash.hidden=true;login.hidden=false;$('#password').value=''}
 async function authenticate(signup){
   if(busy||!form.reportValidity())return;
   lock(true);msg.textContent=signup?'Creating login…':'Signing in…';
   try{
     const data=await api(signup?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:$('#email').value.trim(),password:$('#password').value})});
     $('#password').value='';
     if(signup){msg.textContent='If the address is eligible, check your inbox for a confirmation email. Confirm it, then return here and sign in.';return}
     token=data.access_token;expiration=Date.now()+Math.max(0,(data.expires_in||3600)-30)*1000;
     if(!token)throw Error('Sign-in did not return a session.');
     if(await api('/rest/v1/rpc/is_quiz_admin',{method:'POST',body:'{}'},true)!==true)throw Error('This account is not authorized to view scores.');
     login.hidden=true;dash.hidden=false;msg.textContent='';await load();
   }catch(e){clean();msg.textContent=e.message}
   finally{lock(false)}
 }
 function draw(){
   const rows=$('#rows');rows.replaceChildren();
   const query=$('#filter').value.trim().toLowerCase();
   const filtered=records.filter(r=>r.nickname.toLowerCase().includes(query));
   if(!filtered.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=9;td.textContent=records.length?'No matching nicknames.':'No students have shared progress yet.';tr.append(td);rows.append(tr);return;}
   for(const r of filtered){
     const tr=document.createElement('tr');
     const cell=v=>{const td=document.createElement('td');td.textContent=String(v);tr.append(td);return td};
     cell(r.nickname);cell(r.score+'/'+subject.total);const a=cell(r.answered+'/'+subject.total),bar=document.createElement('div'),fill=document.createElement('span');bar.className='bar';fill.style.width=Math.max(0,Math.min(100,r.answered/subject.total*100))+'%';bar.append(fill);a.append(bar);
     cell(r.completed+'/'+subject.count);cell(r.best_streak);cell(r.score*10);cell(r.completed===subject.count&&subject.collectible?subject.collectible:'—');cell(new Date(r.submitted_at).toLocaleString());
     const td=cell(''),details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('div');summary.textContent='View sections';list.className='section-details';(Array.isArray(r.sections)?r.sections:[]).slice(0,subject.count).forEach((s,i)=>{const item=document.createElement('div');item.textContent=subject.names[i]+': '+String(s.score??0)+'/'+subject.per+', '+String(s.answered??0)+' answered'+(s.completed?' ✓':'');list.append(item)});details.append(summary,list);td.append(details);rows.append(tr);
   }
 }
 async function insights(){
   const key=$('#subject').value,mode=key.endsWith('Easy')?'easy':'hard',sub=key.replace(/Easy$/,'');
   const list=$('#question-insights'),status=$('#question-insight-status');list.replaceChildren();status.textContent='Loading anonymous statistics…';
   try{const rows=await api('/rest/v1/latest_question_practice?select=attempts&subject=eq.'+sub+'&mode=eq.'+mode+'&order=submitted_at.desc&limit=1000',{},true);const totals={};
     for(const row of rows)for(const [id,p] of Object.entries(row.attempts||{})){if(!window.QuestionCatalog[sub]?.[id]||!Array.isArray(p)||p.length!==2||!Number.isInteger(p[0])||!Number.isInteger(p[1])||p[0]<1||p[0]>10000||p[1]<0||p[1]>p[0])continue;const x=totals[id]||={n:0,wrong:0};x.n+=p[0];x.wrong+=p[1]}
     const hard=Object.entries(totals).filter(([,r])=>r.wrong>0).sort((a,b)=>b[1].wrong/b[1].n-a[1].wrong/a[1].n||b[1].n-a[1].n).slice(0,10);status.textContent=rows.length?rows.length+' participating browsers · highest mistake rate first'+(rows.length===1000?' · latest 1,000 browsers':''):'No anonymous question data shared yet.';
     if(rows.length&&!hard.length)status.textContent+=' No incorrect answers recorded.';
     for(const [id,r] of hard){const item=document.createElement('li'),b=document.createElement('b'),desc=document.createElement('div');b.textContent=window.QuestionCatalog[sub][id].question;desc.textContent=window.QuestionCatalog[sub][id].topic+' · '+Math.round(100*r.wrong/r.n)+'% incorrect ('+r.wrong+'/'+r.n+' attempts)';item.append(b,desc);list.append(item)}
   }catch(e){status.textContent='Question statistics unavailable. Try Refresh.'}
 }
 async function load(){
   if(!token||Date.now()>expiration){clean();msg.textContent='Session expired. Please sign in again.';return}
   const refresh=$('#refresh'),selector=$('#subject');refresh.disabled=true;selector.disabled=true;dataStatus.textContent='Loading progress…';
   try{
     const result=await api('/rest/v1/'+subject.view+'?select=*&order=submitted_at.desc&limit=1000'+(subject.filter||''),{},true);
     records=Array.isArray(result)?result:[];$('#students').textContent=records.length;$('#average').textContent=records.length?(records.reduce((a,r)=>a+r.score,0)/records.length).toFixed(1):'—';$('#finished').textContent=records.filter(r=>r.completed===subject.count).length;$('#perfect').textContent=records.filter(r=>r.completed===subject.count&&r.score===subject.total).length;draw();await insights();dataStatus.textContent='Updated '+new Date().toLocaleTimeString()+(records.length===1000?' · Showing latest 1,000 browsers':'');
   }catch(e){if(e.status===401||e.status===403){clean();msg.textContent='Session expired or not authorized.'}else{dataStatus.textContent=e.message}}
   finally{refresh.disabled=false;selector.disabled=false}
 }
 form.addEventListener('submit',e=>{e.preventDefault();authenticate(false)});$('#signup').onclick=()=>authenticate(true);
 $('#subject').onchange=()=>{subject=subjects[$('#subject').value];records=[];draw();$('#students').textContent='0';$('#average').textContent='—';$('#finished').textContent='0';$('#perfect').textContent='0';$('#average-label').textContent='Average score / '+subject.total;$('#finished-label').textContent='All '+subject.count+' completed';load()};$('#refresh').onclick=load;$('#filter').oninput=draw;$('#logout').onclick=async()=>{const old=token;clean();msg.textContent='Signed out.';if(old)try{await fetch(cfg.url+'/auth/v1/logout',{method:'POST',headers:{apikey:cfg.key,Authorization:'Bearer '+old}})}catch{}};
 // Discard any confirmation redirect tokens instead of persisting them.
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
})();

