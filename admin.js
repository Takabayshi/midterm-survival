(() => {
  'use strict';
  const cfg = window.QUIZ_DATABASE, $ = s => document.querySelector(s);
  const byId = id => document.getElementById(id);
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = String(text);
    if (className) node.className = className;
    return node;
  };
  const subjects = {
    writing: {name:'Applied Academic Writing', short:'Academic Writing', collectible:'The Storykeeper', view:'latest_quiz_progress', names:['Clauses','Sentence structures','Comparison paragraphs','Opinion paragraphs','Paragraph coherence','Problem and solution paragraphs']},
    finance: {name:'Financial Literacy', short:'Financial Literacy', collectible:'The Coin Gardener', view:'latest_finance_quiz_progress', names:['Budgeting & Financial Planning','Economic Activity & Business Cycle','CPI, Inflation & Recession','Credit, Debit & Student Credit Cards','Lines of Credit & Interest']},
    marketing: {name:'Introduction to Digital Marketing', short:'Digital Marketing', collectible:'The Signal Scout', view:'latest_marketing_progress', names:['Digital Marketing & Funnel','Branding & Brand Positioning','Market Research & Customer Persona','Developing a Content Calendar']}
  };
  const cohorts = {};
  for (const [id, subject] of Object.entries(subjects)) {
    for (const mode of ['hard','easy']) {
      const key = id + (mode === 'easy' ? 'Easy' : '');
      const per = mode === 'easy' ? 8 : 15;
      cohorts[key] = {...subject,id,key,mode,per,count:subject.names.length,total:subject.names.length*per,
        view:mode === 'easy' && id !== 'finance' ? 'latest_easy_quiz_progress' : subject.view,
        filter:id === 'finance' ? '&mode=eq.'+mode : mode === 'easy' ? '&subject=eq.'+id : ''};
    }
  }
  const pending = ['AI in Office Application and Business','Moral Philosophy'];
  const LIMIT=1000, PAGE_SIZE=25, form=$('#login-form'), login=$('#login'), dash=$('#dashboard');
  const filterIds=['filter','completion','score-filter','time-filter','sort'];
  let token=null, expiration=0, expireTimer, session=0, sessionController, authBusy=false, loading=false, cohortsData={}, questionData=null;
  let questionRequest=0, page=0, filteredRows=[];
  const int=(x,max)=>Number.isInteger(x)?Math.max(0,Math.min(max,x)):0;
  const percent=(a,b)=>b?100*a/b:null;
  const fmtPercent=n=>n===null?'—':Math.round(n)+'%';
  const statusOf=(r,c)=>r.completed===c.count?'completed':r.answered===0?'not-started':'in-progress';
  const labelMode=mode=>mode==='easy'?'Easy':'Hard';
  const validDate=value=>{const n=Date.parse(value);return Number.isFinite(n)?n:0};
  const dateText=(n,short=false)=>n?new Date(n).toLocaleString(undefined,short?{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}:undefined):'Unknown';
  const current=()=>cohorts[$('#subject').value] || cohorts.writing;
  function normalize(row,c){
    const source=Array.isArray(row.sections)?row.sections:[];
    const sections=c.names.map((name,i)=>{
      if (!source[i] || typeof source[i]!=='object') return null;
      const s=source[i], answered=int(s.answered,c.per);
      return {name,answered,score:int(s.score,answered),completed:s.completed===true&&answered===c.per,bestStreak:int(s.best_streak,c.per)};
    });
    const answered=int(row.answered,c.total);
    return {nickname:typeof row.nickname==='string'?row.nickname.slice(0,80):'Unnamed',answered,score:int(row.score,answered),completed:int(row.completed,c.count),
      bestStreak:int(row.best_streak,c.per),at:validDate(row.submitted_at),sections};
  }
  function metrics(rows,c){
    let answered=0,correct=0,complete=0,perfect=0;
    for(const r of rows){answered+=r.answered;correct+=r.score;if(r.completed===c.count){complete++;if(r.score===c.total&&r.answered===c.total)perfect++}}
    return {count:rows.length,answered,correct,complete,perfect,accuracy:percent(correct,answered)};
  }
  function track(n,mode='hard'){
    const wrap=el('div',undefined,'track');
    wrap.setAttribute('aria-hidden','true');
    const fill=el('span',undefined,'fill'+(mode==='easy'?' easy':''));
    fill.style.width=Math.max(0,Math.min(100,n||0))+'%';
    wrap.append(fill);return wrap;
  }
  function empty(node,text){node.replaceChildren(el('p',text,'empty'))}
  function text(id,value){byId(id).textContent=String(value)}
  function setAuthBusy(value){authBusy=value;form.querySelectorAll('button').forEach(b=>b.disabled=value)}
  function resetFilters(){for(const id of filterIds)byId(id).value=({filter:'',sort:'recent'})[id]??'all';page=0}
  function clearView(){
    for(const id of ['subject-performance','activity','sections','reward-summary','question-insights','rows'])byId(id).replaceChildren();
    for(const id of ['students','average','finished','perfect','cohort-count','cohort-accuracy','cohort-complete','cohort-perfect'])text(id,'—');
    for(const id of ['data-status','table-status','question-insight-status','page-status','section-context'])text(id,'');
    $('#export').disabled=true;$('#prev-page').disabled=true;$('#next-page').disabled=true;
  }
  function clean(message=''){
    session++;questionRequest++;sessionController?.abort();sessionController=null;clearTimeout(expireTimer);token=null;expiration=0;loading=false;
    cohortsData={};questionData=null;filteredRows=[];resetFilters();$('#subject').value='writing';$('#minimum-attempts').value='1';clearView();
    dash.hidden=true;login.hidden=false;$('#password').value='';$('#refresh').disabled=false;
    text('login-status',message);
  }
  function expired(generation=session){
    if(generation!==session)return true;
    if(!token||Date.now()>=expiration){clean('Session expired. Please sign in again.');return true}
    return false;
  }
  function isUnauthorized(e){return e?.status===401||e?.status===403}
  async function api(path,options={},auth=false){
    if(!cfg?.url||!cfg?.key)throw Error('Database configuration unavailable.');
    const headers={apikey:cfg.key,'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+token}:{}),...(options.headers||{})};
    const response=await fetch(cfg.url+path,{...options,headers,cache:'no-store',...(auth&&sessionController?{signal:sessionController.signal}:{})});
    const value=await response.json().catch(()=>null);
    if(!response.ok){const e=Error(value?.msg||value?.message||value?.error_description||'Request failed.');e.status=response.status;throw e}
    return value;
  }
  async function authenticate(signup){
    if(authBusy||!form.reportValidity())return;
    setAuthBusy(true);text('login-status',signup?'Creating login…':'Signing in…');
    try{
      const data=await api(signup?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'/auth/v1/token?grant_type=password',
        {method:'POST',body:JSON.stringify({email:$('#email').value.trim(),password:$('#password').value})});
      $('#password').value='';
      if(signup){text('login-status','If the address is eligible, check your email for confirmation, then return here and sign in.');return}
      if(!data?.access_token)throw Error('Sign-in did not return a session.');
      token=data.access_token;expiration=Date.now()+Math.max(0,(Number(data.expires_in)||3600)-30)*1000;
      sessionController=new AbortController();
      if(await api('/rest/v1/rpc/is_quiz_admin',{method:'POST',body:'{}'},true)!==true)throw Error('This account is not authorized to view scores.');
      const generation=++session;
      if(expired(generation))return;
      expireTimer=setTimeout(()=>{if(generation===session)clean('Session expired. Please sign in again.')},Math.min(2147483647,Math.max(0,expiration-Date.now())));
      login.hidden=true;dash.hidden=false;text('login-status','');
      loadAll();
    }catch(e){clean(e.message||'Unable to sign in.')}
    finally{setAuthBusy(false)}
  }
  async function loadAll(){
    if(loading||expired())return;
    loading=true;const generation=session;
    $('#refresh').disabled=true;$('#export').disabled=true;
    cohortsData={};clearView();text('data-status','Loading latest shared progress…');renderOverview();renderCohort();
    try{
      await Promise.all(Object.values(cohorts).map(async c=>{
        try{
          const result=await api('/rest/v1/'+c.view+'?select=nickname,answered,score,completed,best_streak,sections,submitted_at&order=submitted_at.desc&limit='+LIMIT+c.filter,{},true);
          if(generation!==session)return;
          if(!Array.isArray(result))throw Error('Invalid progress response');
          cohortsData[c.key]={rows:result.filter(r=>r&&typeof r==='object').map(r=>normalize(r,c)),capped:result.length>=LIMIT};
        }catch(e){
          if(generation!==session)return;
          if(isUnauthorized(e)){clean('Session expired or not authorized.');return}
          cohortsData[c.key]={error:true,rows:[]};
        }
      }));
      if(generation!==session||expired(generation))return;
      const bad=Object.values(cohortsData).filter(x=>x.error).length, capped=Object.values(cohortsData).filter(x=>x.capped).length;
      text('data-status','Updated '+new Date().toLocaleTimeString()+(bad?' · '+bad+' cohort'+(bad===1?'':'s')+' unavailable; totals exclude them.':'')+(capped?' · Latest '+LIMIT+' records shown for '+capped+' large cohort'+(capped===1?'':'s')+'.':''));
    }finally{
      if(generation===session){
        loading=false;$('#refresh').disabled=false;renderOverview();renderCohort();loadInsights();
      }
    }
  }
  function renderOverview(){
    const host=$('#subject-performance'), activity=$('#activity');
    host.replaceChildren();activity.replaceChildren();
    const total={count:0,answered:0,correct:0,complete:0,perfect:0};
    let available=0;const recent=[];
    for(const [id,s] of Object.entries(subjects)){
      const block=el('div',undefined,'subject-block');
      block.append(el('div',s.short,'subject-title'));
      for(const mode of ['easy','hard']){
        const c=cohorts[id+(mode==='easy'?'Easy':'')],data=cohortsData[c.key];
        const info=el('div',undefined,'subject-row');info.append(el('span',labelMode(mode)));
        if(data&&!data.error){
          ++available;const m=metrics(data.rows,c);
          for(const k of Object.keys(total))total[k]+=m[k];
          for(const r of data.rows)if(r.at)recent.push({r,c});
          info.append(track(m.accuracy,mode),el('b',m.count?fmtPercent(m.accuracy):'No data'));
          info.title=m.count+' shared records'+(m.answered?' · '+m.correct+'/'+m.answered+' recorded answers':'');
        } else {info.append(track(null,mode),el('b',data?.error?'Unavailable':'…'))}
        block.append(info);
      }
      host.append(block);
    }
    const coming=el('p','Awaiting materials: '+pending.join(' · '),'subtle');host.append(coming);
    text('students',available?total.count:'—');text('average',available?fmtPercent(percent(total.correct,total.answered)):'—');
    text('finished',available?total.complete:'—');text('perfect',available?total.perfect:'—');
    const newest=recent.sort((a,b)=>b.r.at-a.r.at).slice(0,7);
    if(!newest.length){activity.append(el('li',loading?'Loading activity…':'No shared activity available.','empty'));return}
    for(const {r,c} of newest){
      const item=el('li'),label=el('div'),when=el('time',dateText(r.at,true));
      label.append(el('strong',r.nickname),el('span',c.short+' · '+labelMode(c.mode)));
      when.dateTime=new Date(r.at).toISOString();item.append(label,when);activity.append(item);
    }
  }
  function selectRows(rows,c){
    const query=$('#filter').value.trim().toLocaleLowerCase(), completion=$('#completion').value, score=$('#score-filter').value, days=Number($('#time-filter').value), sort=$('#sort').value, now=Date.now();
    return rows.filter(r=>{
      const accuracy=percent(r.score,r.answered);
      if(query&&!r.nickname.toLocaleLowerCase().includes(query))return false;
      if(completion!=='all'&&statusOf(r,c)!==completion)return false;
      if(days&&(!r.at||r.at<now-days*86400000))return false;
      if(score==='high'&&!(accuracy!==null&&accuracy>=80))return false;
      if(score==='middle'&&!(accuracy!==null&&accuracy>=50&&accuracy<80))return false;
      if(score==='low'&&!(accuracy!==null&&accuracy<50))return false;
      if(score==='none'&&accuracy!==null)return false;
      return true;
    }).sort((a,b)=>{
      if(sort==='name')return a.nickname.localeCompare(b.nickname)||b.at-a.at;
      if(sort==='accuracy')return (percent(b.score,b.answered)??-1)-(percent(a.score,a.answered)??-1)||b.at-a.at;
      if(sort==='progress')return b.completed-a.completed||b.answered-a.answered||b.at-a.at;
      return b.at-a.at;
    });
  }
  function renderCohort(){
    const c=current(),data=cohortsData[c.key];
    text('section-context',c.name+' · '+labelMode(c.mode)+' · All shared records in selected cohort');
    const rows=data?.rows||[],available=!!data&&!data.error;
    const m=metrics(rows,c);
    text('cohort-count',available?m.count:'—');text('cohort-accuracy',available?fmtPercent(m.accuracy):'—');
    text('cohort-complete',available?m.complete:'—');text('cohort-perfect',available?m.perfect:'—');
    filteredRows=available?selectRows(rows,c):[];
    page=Math.min(page,Math.max(0,Math.ceil(filteredRows.length/PAGE_SIZE)-1));
    drawTable(c,data);drawSections(c,data);drawRewards(c,data);
  }
  function drawTable(c,data){
    const host=$('#rows'),n=filteredRows.length;host.replaceChildren();
    const start=page*PAGE_SIZE,end=Math.min(start+PAGE_SIZE,n);
    $('#export').disabled=!n||loading;$('#prev-page').disabled=page===0;$('#next-page').disabled=end>=n;
    text('table-status',data?.error?'Progress unavailable. Try Refresh data.':!data?'Loading this cohort…':n+' of '+data.rows.length+' shared records'+(data.capped?' · latest '+LIMIT+' only':''));
    text('page-status',n?'Showing '+(start+1)+'–'+end+' of '+n:'No records to display');
    if(!n){
      const tr=el('tr'),td=el('td',data?.error?'Could not load records.':!data?'Loading…':data.rows.length?'No matching records.':'No progress shared for this subject and mode yet.','empty');
      td.colSpan=8;tr.append(td);host.append(tr);return;
    }
    for(const r of filteredRows.slice(start,end)){
      const tr=el('tr'),name=el('td'),details=el('details'),list=el('div',undefined,'section-details');
      name.append(el('div',r.nickname,'nickname'));
      details.append(el('summary','View sections'));
      r.sections.forEach((s,i)=>{
        const line=el('div');line.append(el('div',c.names[i],'detail-name'),el('div',s?s.score+'/'+c.per+' correct · '+s.answered+' answered'+(s.completed?' · Complete':''):'No shared section data'));
        list.append(line);
      });
      details.append(list);name.append(details);tr.append(name);
      const answered=el('td',r.answered+'/'+c.total);
      answered.append(track(percent(r.answered,c.total),c.mode));
      tr.append(el('td',r.score+'/'+c.total),answered,el('td',r.completed+'/'+c.count),el('td',fmtPercent(percent(r.score,r.answered))),el('td',r.bestStreak));
      const reward=el('td');
      if(r.completed===c.count){reward.append(el('span',c.mode==='hard'?'Regular + Gold':'Regular',c.mode==='hard'?'tag gold':'tag'))}
      else reward.textContent='—';
      tr.append(reward,el('td',dateText(r.at)));host.append(tr);
    }
  }
  function drawSections(c,data){
    const host=$('#sections');host.replaceChildren();
    if(!data||data.error||!data.rows.length){empty(host,data?.error?'Section data unavailable.':!data?'Loading sections…':'No shared section records.');return}
    c.names.forEach((name,i)=>{
      let score=0,answered=0,complete=0,reported=0;
      for(const r of data.rows){const s=r.sections[i];if(!s)continue;reported++;score+=s.score;answered+=s.answered;if(s.completed)complete++}
      const a=percent(score,answered), item=el('div',undefined,'metric'),head=el('div',undefined,'metric-head');
      head.append(el('strong',name),el('b',fmtPercent(a)));item.append(head,track(a,c.mode),el('p',reported?score+'/'+answered+' correct · '+complete+'/'+reported+' reporting records complete':'No shared section data'));
      host.append(item);
    });
  }
  function drawRewards(c,data){
    const host=$('#reward-summary');host.replaceChildren();
    if(!data||data.error){empty(host,data?.error?'Reward data unavailable.':'Loading reward eligibility…');return}
    const complete=metrics(data.rows,c).complete;
    for(const gold of [false,true]){
      const card=el('div',undefined,'reward-card'),desc=el('div');
      desc.append(el('strong',c.collectible+(gold?' · Gold Edition':'')),el('small',gold?'Hard-mode eligible records':'Regular collectible eligible records'));
      card.append(el('span',gold?'✦':'🎁','reward-icon'),desc,el('b',gold&&c.mode==='easy'?'—':complete));host.append(card);
    }
  }
  async function loadInsights(){
    if(expired())return;
    const c=current(),generation=session,request=++questionRequest;
    questionData=null;$('#question-insights').replaceChildren();text('question-insight-status','Loading anonymous question statistics…');
    try{
      const rows=await api('/rest/v1/latest_question_practice?select=attempts&subject=eq.'+c.id+'&mode=eq.'+c.mode+'&order=submitted_at.desc&limit='+LIMIT,{},true);
      if(generation!==session||request!==questionRequest)return;
      if(!Array.isArray(rows))throw Error('Invalid statistics');
      const catalog=window.QuestionCatalog?.[c.id];
      if(!catalog)throw Error('Question catalog unavailable');
      const totals=Object.create(null);
      for(const row of rows)for(const [id,p] of Object.entries(row?.attempts||{})){
        if(!Object.hasOwn(catalog,id)||!Array.isArray(p)||p.length!==2||!Number.isInteger(p[0])||!Number.isInteger(p[1])||p[0]<1||p[0]>10000||p[1]<0||p[1]>p[0])continue;
        const x=totals[id]||={n:0,wrong:0};x.n+=p[0];x.wrong+=p[1];
      }
      questionData={key:c.key,catalog,totals,count:rows.length};drawInsights();
    }catch(e){
      if(generation!==session||request!==questionRequest)return;
      if(isUnauthorized(e)){clean('Session expired or not authorized.');return}
      text('question-insight-status','Question statistics unavailable. Try Refresh data.');
    }
  }
  function drawInsights(){
    const data=questionData,host=$('#question-insights');host.replaceChildren();
    if(!data||data.key!==current().key)return;
    const minimum=Number($('#minimum-attempts').value)||1;
    const ranked=Object.entries(data.totals).filter(([,r])=>r.wrong>0&&r.n>=minimum).sort((a,b)=>b[1].wrong/b[1].n-a[1].wrong/a[1].n||b[1].n-a[1].n).slice(0,10);
    text('question-insight-status',data.count?data.count+' anonymous browser records · highest mistake rate first'+(data.count>=LIMIT?' · latest '+LIMIT+' only':''):'No anonymous question data shared yet.');
    if(!ranked.length){if(data.count)empty(host,'No incorrect answers meet the minimum-attempt filter.');return}
    for(const [id,r] of ranked){
      const item=el('div',undefined,'metric'),head=el('div',undefined,'metric-head'),rate=percent(r.wrong,r.n);
      head.append(el('strong',data.catalog[id].question),el('b',fmtPercent(rate)+' wrong'));item.append(head,track(rate),el('p',data.catalog[id].topic+' · '+r.wrong+'/'+r.n+' attempts incorrect'));host.append(item);
    }
  }
  // Quote fields and neutralize spreadsheet formulas in untrusted student nicknames.
  function csvCell(value){
    let s=String(value??'');
    if(/^\s*[=+\-@\t\r\n]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  }
  function exportCSV(){
    if(expired()||!filteredRows.length||loading)return;
    const c=current();
    const header=['Nickname','Subject','Mode','Score','Answered','Total questions','Sections completed','Total sections','Accuracy (%)','Best streak','Reward eligibility','Last shared (UTC)',...c.names.flatMap(s=>[s+' correct',s+' answered',s+' completed'])];
    const content=[header,...filteredRows.map(r=>[r.nickname,c.name,labelMode(c.mode),r.score,r.answered,c.total,r.completed,c.count,r.answered?Math.round(percent(r.score,r.answered)):'',r.bestStreak,
      r.completed===c.count?(c.mode==='hard'?'Regular + Gold':'Regular'):'',r.at?new Date(r.at).toISOString():'',
      ...r.sections.flatMap(s=>s?[s.score,s.answered,s.completed?'Yes':'No']:['','',''])])].map(line=>line.map(csvCell).join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/csv;charset=utf-8'}));
    const a=el('a');a.href=url;a.download='midterm-survival-'+c.id+'-'+c.mode+'-'+new Date().toISOString().slice(0,10)+'.csv';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  form.addEventListener('submit',e=>{e.preventDefault();authenticate(false)});
  $('#signup').onclick=()=>authenticate(true);
  $('#refresh').onclick=loadAll;
  $('#logout').onclick=async()=>{
    const old=token;clean('Signed out.');
    if(old)try{await fetch(cfg.url+'/auth/v1/logout',{method:'POST',headers:{apikey:cfg.key,Authorization:'Bearer '+old}})}catch{}
  };
  $('#subject').onchange=()=>{page=0;renderCohort();loadInsights()};
  for(const id of filterIds)byId(id).addEventListener(id==='filter'?'input':'change',()=>{page=0;renderCohort()});
  $('#clear-filters').onclick=()=>{resetFilters();renderCohort()};
  $('#prev-page').onclick=()=>{page=Math.max(0,page-1);drawTable(current(),cohortsData[current().key])};
  $('#next-page').onclick=()=>{page++;drawTable(current(),cohortsData[current().key])};
  $('#minimum-attempts').onchange=drawInsights;
  $('#export').onclick=exportCSV;
  // Discard email-confirmation redirect fragments; sessions are never persisted.
  if(location.hash&&!['#overview','#student-progress','#question-panel','#rewards'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search);
})();
