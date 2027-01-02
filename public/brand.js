document.querySelectorAll('[data-suspect]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('puzzle-result').textContent=b.dataset.suspect==='sam'?'Correct. Sam claims to have entered a locked library. You found the inconsistent statement.':'Not quite. Look at the shared clue: which statement mentions the locked library?'}))
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
const themeButton=document.querySelector('[data-theme-toggle]')
if(themeButton){
 const apply=theme=>{document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-pressed',String(theme==='light'));themeButton.setAttribute('aria-label',theme==='light'?'Switch to night theme':'Switch to day theme')}
 apply(localStorage.getItem('hm-theme')==='light'?'light':'dark')
 themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';localStorage.setItem('hm-theme',next);apply(next)})
}
