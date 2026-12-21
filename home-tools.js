(() => {
 const host=document.getElementById('home-study-tools');if(!host)return;
 const labels={notes:'Quick Notes',flash:'Flashcards',review:'Review Mistakes',mock:'Mock Test'};
 const dialog=document.getElementById('study-subject-dialog'),title=dialog.querySelector('h2');
 let tool='notes';
 host.querySelectorAll('[data-home-tool]').forEach(b=>b.onclick=()=>{
  tool=b.dataset.homeTool;title.textContent=labels[tool]+' · Choose a subject';
  dialog.querySelectorAll('[data-study-subject]').forEach(a=>a.href=a.dataset.studySubject+'.html?tool='+tool);
  dialog.showModal();
 });
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
