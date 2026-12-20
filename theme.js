(() => {
 const key='midterm-survival-theme-v1';let theme='light';
 try{const stored=localStorage.getItem(key);theme=stored==='dark'||stored==='light'?stored:(window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}
 function apply(value,remember=false){theme=value;document.documentElement.dataset.theme=value;document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.textContent=value==='dark'?'☀ Light':'☾ Dark';b.setAttribute('aria-pressed',String(value==='dark'));b.setAttribute('aria-label',value==='dark'?'Switch to light mode':'Switch to dark mode')});if(remember)try{localStorage.setItem(key,value)}catch{}}
 apply(theme);document.addEventListener('DOMContentLoaded',()=>{apply(theme);document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.onclick=()=>apply(theme==='dark'?'light':'dark',true)})});
})();