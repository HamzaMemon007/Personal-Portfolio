/* Session welcome + real route loading, with a bounded, non-blocking fallback. */
(()=>{
 if(window.__hmExperience)return
 window.__hmExperience=true
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const home=location.pathname==='/'||location.pathname==='/index.html'
 const reactPage=home||/^\/admin\/?$/.test(location.pathname)
 const admin=/^\/admin\/?$/.test(location.pathname)
 const ur=document.documentElement.lang==='ur'
 const seenKey='hm-welcome-v7'
 let seen=false,arriving=false,light=false
 try{seen=sessionStorage.getItem(seenKey)==='1';arriving=sessionStorage.getItem('hm-route-pending')==='1';sessionStorage.removeItem('hm-route-pending');light=localStorage.getItem('hm-theme')==='light'}catch{}
 const first=!seen&&!admin&&!location.hash&&!reduced
 const progress=document.createElement('div')
 progress.className='hm-route-progress';progress.setAttribute('aria-hidden','true');progress.innerHTML='<i></i>';document.body.append(progress)
 let progressTimer
 const stopProgress=()=>{clearTimeout(progressTimer);progress.classList.remove('hm-active')}
 const startProgress=(timeout=4500)=>{clearTimeout(progressTimer);progress.classList.add('hm-active');progressTimer=setTimeout(stopProgress,timeout)}
 let overlay,shownAt=0,deadline,finishTimer
 const clearWelcome=()=>{
  clearTimeout(deadline);clearTimeout(finishTimer)
  if(!overlay)return
  const el=overlay;overlay=null
  el.classList.add('hm-exit')
  el.inert=true
  setTimeout(()=>el.remove(),300)
 }
 if(first){
  try{sessionStorage.setItem(seenKey,'1')}catch{}
  shownAt=performance.now()
  overlay=document.createElement('div')
  overlay.className='hm-experience'+(light?' hm-light':'')
  overlay.innerHTML='<div class="hm-experience-inner"><div class="hm-emblem"><img src="/hm.svg" alt="" width="85" height="85"></div><div class="hm-welcome">'+(ur?'خوش آمدید':'Welcome to my portfolio')+'</div><div class="hm-experience-title">Hamza Memon<span>.</span></div><p class="hm-experience-desc">'+(ur?'گیم اور سافٹ ویئر ڈیولپر':'Game &amp; Software Developer')+'</p><div class="hm-load-track" aria-hidden="true"><i></i></div><span class="hm-load-label" role="status">'+(ur?'لوڈ ہو رہا ہے…':'Loading portfolio…')+'</span><button class="hm-skip" type="button">'+(ur?'آگے بڑھیں':'Skip intro')+'</button></div>'
  document.body.append(overlay)
  overlay.querySelector('button').addEventListener('click',clearWelcome)
  deadline=setTimeout(clearWelcome,2800)
 }else if((reactPage||arriving)&&!reduced)startProgress()
 const ready=()=>{
  if(arriving&&!reduced){clearTimeout(progressTimer);progressTimer=setTimeout(stopProgress,240)}else stopProgress()
  if(overlay){overlay.querySelector('.hm-load-label').textContent=ur?'تیار ہے':'Ready';finishTimer=setTimeout(clearWelcome,Math.max(0,700-(performance.now()-shownAt)))}
 }
 if(reactPage&&document.documentElement.dataset.portfolioReady!=='true')window.addEventListener('portfolio:ready',ready,{once:true})
 else ready()
 // No interception: real navigation, keyboard use, new tabs, downloads and history continue normally.
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  const a=event.target.closest?.('a[href]')
  if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return
  let url;try{url=new URL(a.href,location.href)}catch{return}
  if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))return
  if(/\.(pdf|apk|webp|png|jpg|zip|svg)$/i.test(url.pathname))return
  if(url.pathname===location.pathname&&url.search===location.search){
   if(url.hash!==location.hash&&!reduced)startProgress(240)
   return
  }
  try{sessionStorage.setItem('hm-route-pending','1')}catch{}
  clearWelcome();startProgress()
 })
 window.addEventListener('pageshow',event=>{if(event.persisted){clearWelcome();stopProgress()}})
 window.addEventListener('pagehide',()=>{clearWelcome();stopProgress()})
 window.addEventListener('keydown',event=>{if(event.key==='Escape'||(event.key==='Tab'&&overlay))clearWelcome()})
 // A failed module or a slow network must never leave the visitor trapped behind a splash.
})()
