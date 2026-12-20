const rewards=[
  {name:'Campaign Bunny',condition:'Finish all four weeks',message:'You did it! Your campaign is ready for a victory hop. ♡',type:'bunny',prop:'📣'},
  {name:'Marketing Star',condition:'Get a best score of 60/60',message:'Certified marketing superstar! Your crown awaits.',type:'cat',prop:'⭐'}
];
function rewardCard(reward,unlocked){
  return '<article class="reward-card '+(reward.type==='cat'?'gold ':'')+(unlocked?'unlocked':'locked')+'"><div class="reward-stage" aria-hidden="true"><span class="sparkle s1">✦</span><span class="sparkle s2">✧</span><span class="sparkle s3">✧</span><span class="sparkle s4">✦</span><div class="mascot '+reward.type+'"><span class="ear left"></span><span class="ear right"></span>'+(reward.type==='cat'?'<span class="crown">👑</span>':'')+'<div class="face"><span class="eye left"></span><span class="eye right"></span><span class="cheek left"></span><span class="cheek right"></span><span class="nose"></span><span class="mouth"></span></div><span class="prop">'+reward.prop+'</span></div></div><div class="reward-content"><span class="reward-status">'+(unlocked?'✨ UNLOCKED':'🔒 LOCKED')+'</span><h3>'+reward.name+'</h3><p>'+(unlocked?reward.message:reward.condition)+'</p></div></article>';
}
function rewardFlags(progress,lessons){
  const complete=progress.every(p=>p.bestScore!==null);
  return [complete,complete&&progress.every((p,i)=>p.bestScore===lessons[i].questions.length)];
}
function rewardsPanel(progress,lessons,mini=false){
  const [complete,perfect]=rewardFlags(progress,lessons);
  const headline=perfect?'Two rewards unlocked! 👑':complete?'Meet your new study buddy! 🐰':'Collect your rewards';
  return '<section class="reward-area" aria-label="Quiz rewards"><h2>'+headline+'</h2>'+(!mini?'<p class="reward-intro">'+(perfect?'You earned a perfect score across all four weeks.':complete?'You finished every section. Keep practising to unlock the golden reward.':'Finish all four weeks to earn Campaign Bunny, then aim for a perfect score to collect Marketing Star.')+'</p>':'')+'<div class="reward-grid">'+rewardCard(rewards[0],complete)+rewardCard(rewards[1],perfect)+'</div></section>';
}
function renderRewardDemo(){
  root.innerHTML='<div class="demo-note"><strong>Reward preview only.</strong> These are sample unlocked rewards, not real quiz results. Your progress is unchanged.</div><div class="reward-area"><h2>Look what you can earn!</h2><p class="reward-intro">Finish every section for Campaign Bunny. Achieve a perfect 60/60 across your best section scores for Marketing Star.</p><div class="reward-grid">'+rewardCard(rewards[0],true)+rewardCard(rewards[1],true)+'</div></div><div class="reward-celebration perfect">🎉 60/60 · Both rewards unlocked!</div><a href="marketing.html" class="secondary demo-link">Back to the real quiz</a>';
}
