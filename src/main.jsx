import React,{useEffect,useMemo,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight,ArrowRight,ArrowDown,ArrowUp,ChevronLeft,ChevronRight,Sun,Moon,Menu,X,Gamepad2,Code2,Database,Mail,Github,Linkedin,MapPin,Monitor,Lock,Search,Layers,Globe,Copy,Check,Play,Pause,ExternalLink,Command,LayoutGrid,Terminal,Workflow} from 'lucide-react'
import {Swiper,SwiperSlide} from 'swiper/react'
import {A11y,Keyboard,Autoplay} from 'swiper/modules'
import 'swiper/css'
import './style.css'
import './premium.css'
import {normalizeContent,safeLink,safeImage} from './content.js'
import {CVLink,CaseStudy,Journey,GitHubActivity,DeveloperTerminal} from './Advanced.jsx'
const ContactForm=React.lazy(()=>import('./Engagement.jsx').then(m=>({default:m.ContactForm})))
const AnalyticsConsent=React.lazy(()=>import('./Engagement.jsx').then(m=>({default:m.AnalyticsConsent})))
import './advanced.css'
const Admin=React.lazy(()=>import('./Admin.jsx'))
import {projectPath} from './brand.js'
import {SearchPalette,Services,Journal,TechnologyStrip,InstallButton,NearView} from './BrandExtras.jsx'
import './v6.css'

const navLinks=[['Home','home'],['Featured','games'],['Projects','development'],['About','about'],['Journey','journey']]
const skillIcons=[Monitor,Database,Gamepad2,Terminal]
const projectIcons={Games:Gamepad2,Web:Monitor,Software:Code2}
const external={target:'_blank',rel:'noopener noreferrer'}
const isLocal=href=>typeof href==='string'&&href.startsWith('#')
const validHref=href=>isLocal(href)?href:safeLink(href)

function Logo({name='Hamza Memon'}) {
  return <a className="v4-logo" href="/#home" aria-label={name+' home'}><img src="/hm.svg" alt=""/><span>{name}<small>GAME & SOFTWARE DEVELOPMENT</small></span></a>
}
function Action({href,children,secondary=false,icon:Icon=ArrowUpRight,onClick,className=''}) {
  const cls='v4-action '+(secondary?'v4-secondary ':'v4-primary ')+className
  if(onClick)return <button type="button" className={cls} onClick={onClick}>{children}<Icon size={17}/></button>
  const link=validHref(href)
  return link?<a href={link} className={cls} {...(isLocal(href)?{}:external)}>{children}<Icon size={17}/></a>:null
}
function Art({project,preview=false,className='',eager=false}) {
  const src=safeImage(preview?project.preview||project.image:project.image)
  const [failed,setFailed]=useState(false)
  useEffect(()=>setFailed(false),[src])
  const Icon=projectIcons[project.category]||Code2
  return <div className={'v4-art '+className} style={{'--project-accent':project.accent||'#55dfff'}}>
    {src&&!failed?<img src={src} alt="" loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>:<div className="v4-art-fallback"><Icon size={48}/><span>{project.category}</span></div>}
  </div>
}
function Status({project}) {
  return safeLink(project.demo)?<span className="v4-status"><i/>{project.status||'Live project'}</span>:null
}
function TagList({tags=[]}) {
  return <div className="v4-tags">{tags.map((tag,i)=><span key={tag+i}>{tag}</span>)}</div>
}
function ProjectCard({project,onDetails}) {
  return <article className="v4-card" style={{'--project-accent':project.accent||'#55dfff'}}>
    <button className="v4-card-visual" onClick={()=>onDetails(project)} aria-label={'View '+project.title}>
      <Art project={project}/><span className="v4-category">{project.category}</span><span className="v4-expand"><ArrowUpRight size={20}/></span>
    </button>
    <div className="v4-card-body"><div className="v4-card-meta"><span>{project.type}</span><Status project={project}/></div><h3>{project.title}</h3><p>{project.description}</p><TagList tags={project.tags}/>
      <div className="v4-card-actions">
        {safeLink(project.demo)&&<a href={safeLink(project.demo)} {...external} className="v4-card-demo" aria-label={'Open '+project.title+' live demo'}>{project.category==='Games'?<Play size={15}/>:<ExternalLink size={15}/>} {project.category==='Games'?'Play game':'Live demo'} <ArrowUpRight size={14}/></a>}
        <button className="v4-card-details" onClick={()=>onDetails(project)}>Details <ArrowRight size={15}/></button>{projectPath(project)&&<a className="v6-case-link" href={projectPath(project)}>Case study <ArrowUpRight size={14}/></a>}
        {safeLink(project.source)&&<a href={safeLink(project.source)} {...external} className="v4-source" aria-label={project.category==='Games'?'Download '+project.title:'View '+project.title+' repository'} title={project.category==='Games'?'Download':'Source code'}><Github size={18}/></a>}
      </div>
    </div>
  </article>
}
function ProjectDialog({project,onClose}) {
  const [showPreview,setShowPreview]=useState(true)
  const hasBoth=Boolean(safeImage(project.preview)&&safeImage(project.image)&&project.preview!==project.image)
  const close=useRef(null)
  useEffect(()=>{
    const last=document.activeElement
    const oldOverflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    close.current?.focus()
    const key=e=>{
      if(e.key==='Escape')onClose()
      if(e.key==='Tab'){
        const controls=[...document.querySelectorAll('.v4-dialog button:not([disabled]),.v4-dialog a[href]')]
        if(!controls.length)return
        if(e.shiftKey&&document.activeElement===controls[0]){e.preventDefault();controls.at(-1)?.focus()}
        else if(!e.shiftKey&&document.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus()}
      }
    }
    document.addEventListener('keydown',key)
    return()=>{document.body.style.overflow=oldOverflow;document.removeEventListener('keydown',key);last?.focus()}
  },[onClose])
  return <div className="v4-dialog-overlay" onClick={onClose}><section className="v4-dialog" role="dialog" aria-modal="true" aria-label={project.title} onClick={e=>e.stopPropagation()}>
    <div className="v4-dialog-top"><span>{project.category} / {project.title}</span><button ref={close} className="v4-icon" onClick={onClose} aria-label="Close project"><X size={22}/></button></div>
    <div className="v4-dialog-art"><Art project={project} preview={showPreview} eager/></div>
    {hasBoth&&<div className="v4-preview-toggle"><button className={showPreview?'active':''} aria-pressed={showPreview} onClick={()=>setShowPreview(true)}>Live screenshot</button><button className={!showPreview?'active':''} aria-pressed={!showPreview} onClick={()=>setShowPreview(false)}>Cover artwork</button></div>}
    <div className="v4-dialog-body"><div className="v4-card-meta"><span>{project.type}</span><Status project={project}/></div><h2>{project.title}</h2><p>{project.detail||project.description}</p><CaseStudy project={project}/>{projectPath(project)&&<a className="v4-action v4-secondary" href={projectPath(project)}>Full case study <ArrowUpRight size={17}/></a>}<TagList tags={project.tags}/><div className="v4-actions"><Action href={project.demo}>{project.category==='Games'?'Play online':'Visit project'}</Action><Action href={project.source} secondary icon={Github}>{project.id==='mafia'?'Android download':'Source repository'}</Action></div></div>
  </section></div>
}
function Header({content,theme,onTheme,active,menu,setMenu,onSearch}) {
  return <header className="v4-header"><div className="v4-shell v4-header-inner">
    <Logo name={content.name}/>
    <nav className={'v4-nav '+(menu?'open':'')} aria-label="Main navigation">{navLinks.map(([label,id])=><a href={'#'+id} key={id} onClick={()=>setMenu(false)} aria-current={active===id?'location':undefined}>{label}</a>)}<a className="v4-mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav>
    <div className="v4-header-actions"><a href="/ur/" className="v6-lang" lang="ur" aria-label="Urdu portfolio">اردو</a><button className="v4-icon v6-search-trigger" aria-label="Search portfolio" onClick={onSearch}><Search size={18}/><kbd>Ctrl K</kbd></button><button type="button" className="v4-theme" aria-label={theme==='dark'?'Switch to day theme':'Switch to night theme'} onClick={onTheme}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}<span>{theme==='dark'?'Day':'Night'}</span></button><a href="#contact" className="v4-header-contact">Get in touch <ArrowUpRight size={15}/></a><button className="v4-icon v4-menu" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button></div>
  </div></header>
}
function Hero({content,flagship,liveCount,onDetails}) {
  const [first,...last]=content.name.trim().split(/\s+/)
  const gameCount=content.projects.filter(p=>p.category==='Games').length
  return <section className="v4-hero" id="home"><div className="v4-shell">
    <div className="v4-hero-grid">
      <div className="v4-hero-copy">
        <p className="v4-kicker"><span className="v4-signal"/>{content.headline}</p>
        <h1>{first} <span>{last.join(' ')}<b>.</b></span></h1>
        <p className="v4-tagline">{content.tagline}</p>
        <div className="v4-actions"><Action href="#games" icon={ArrowDown}>Explore my work</Action><Action href="#contact" secondary>Contact me</Action><CVLink content={content}/></div>
        <div className="v4-hero-links"><span><MapPin size={16}/>{content.location}</span>{safeLink(content.github)&&<a href={safeLink(content.github)} {...external}><Github size={17}/>GitHub <ArrowUpRight size={12}/></a>}{safeLink(content.linkedin)&&<a href={safeLink(content.linkedin)} {...external}><Linkedin size={17}/>LinkedIn <ArrowUpRight size={12}/></a>}</div>
      </div>
      <div className="v4-hero-visual">
        <div className="v4-hero-image"><img src="/art/hero.webp" alt="Cinematic concept artwork of a game development studio overlooking a mountainous game world" fetchPriority="high"/><div className="v4-hero-vignette"/></div>
        {flagship&&<button className="v4-hero-feature" onClick={()=>onDetails(flagship)} aria-label={'Explore featured game '+flagship.title}><Art project={flagship} eager/><div><span>Featured game</span><strong>{flagship.title}</strong></div><span className="v4-hero-feature-arrow"><ArrowUpRight size={21}/></span></button>}
      </div>
    </div>
    <div className="v4-overview">
      <div><Layers size={23}/><div><strong>{content.projects.length}</strong><span>Projects</span></div></div>
      <div><Globe size={23}/><div><strong>{liveCount}</strong><span>Live experiences</span></div></div>
      <div><Gamepad2 size={23}/><div><strong>{gameCount}</strong><span>{gameCount===1?'Game':'Games'}</span></div></div>
      <div><Code2 size={23}/><div><strong>{content.skills.length}</strong><span>Skill areas</span></div></div>
      <a className="v4-overview-link" href="#development">Browse portfolio <ArrowDown size={18}/></a>
    </div>
  </div></section>
}
function Featured({projects,onDetails}) {
  const [active,setActive]=useState(0)
  const [playing,setPlaying]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const swiper=useRef(null)
  const thumbs=useRef(null)
  useEffect(()=>{const el=thumbs.current?.children[active];if(el&&thumbs.current)thumbs.current.scrollTo({left:Math.max(0,el.offsetLeft-(thumbs.current.clientWidth-el.clientWidth)/2),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},[active])
  if(!projects.length)return null
  const selectedIndex=Math.min(active,projects.length-1)
  function togglePlayback(){const s=swiper.current;if(!s||projects.length<2)return;if(playing){s.autoplay.stop();setPlaying(false)}else{s.autoplay.start();setPlaying(true)}}
  function pauseForFocus(){if(playing&&swiper.current?.autoplay.running)swiper.current.autoplay.pause()}
  function resumeAfterFocus(e){if(!e.currentTarget.contains(e.relatedTarget)&&playing&&swiper.current?.autoplay.running)swiper.current.autoplay.resume()}
  return <section onFocusCapture={pauseForFocus} onBlurCapture={resumeAfterFocus} className="v4-shell v4-section" id="games">
    <div className="v4-section-head"><div><p className="v4-kicker"><Gamepad2 size={17}/> Featured work</p><h2>Built to be <em>experienced.</em></h2></div><div className="v4-carousel-nav"><span>{String(selectedIndex+1).padStart(2,'0')} <small>/ {String(projects.length).padStart(2,'0')}</small></span><button className="v4-icon v4-autoplay" onClick={togglePlayback} aria-label={playing?'Pause carousel':'Play carousel'} disabled={projects.length<2} title={playing?'Pause carousel':'Play carousel'}>{playing?<Pause size={18}/>:<Play size={18}/>}</button><button aria-label="Previous project" className="v4-icon" disabled={projects.length<2} onClick={()=>swiper.current?.slidePrev()}><ChevronLeft/></button><button aria-label="Next project" className="v4-icon" disabled={projects.length<2} onClick={()=>swiper.current?.slideNext()}><ChevronRight/></button></div></div>
    <div className="v4-showcase">
      <Swiper modules={[A11y,Keyboard,Autoplay]} onSwiper={s=>{swiper.current=s;if(!playing||projects.length<2)s.autoplay.stop()}} onSlideChange={s=>setActive(s.activeIndex)} slidesPerView={1} rewind={projects.length>1} speed={650} spaceBetween={16} autoplay={{delay:5500,disableOnInteraction:false,pauseOnMouseEnter:true,stopOnLastSlide:false}} keyboard={{enabled:true,onlyInViewport:true}} grabCursor className="v4-swiper">
        {projects.map((p,i)=><SwiperSlide key={p.id}><article className="v4-feature-slide" style={{'--project-accent':p.accent||'#55dfff'}}>
          <div className="v4-feature-screen"><div className="v4-screen-head"><div className="v4-window-dots"><i/><i/><i/></div><span>{p.preview?'Live project preview':p.id==='mafia'?'Game artwork':'Project preview'}</span><Monitor size={14}/></div><div className="v4-screen-art"><Art project={p} preview eager={i===0}/></div></div>
          <div className="v4-feature-content"><div className="v4-feature-meta"><span>{p.type}</span><Status project={p}/></div><h3>{p.title}</h3><p>{p.description}</p><TagList tags={p.tags}/><div className="v4-actions"><Action href={p.demo} icon={p.category==='Games'?Play:ArrowUpRight}>{p.category==='Games'?'Play online':'Live demo'}</Action><Action secondary onClick={()=>onDetails(p)}>Project details</Action></div></div>
        </article></SwiperSlide>)}
      </Swiper>
      <div className="v4-thumb-strip" ref={thumbs} aria-label="Choose featured project">{projects.map((p,i)=><button key={p.id} className={'v4-thumb '+(selectedIndex===i?'active':'')} aria-pressed={selectedIndex===i} onClick={()=>swiper.current?.slideTo(i)} aria-label={'Show '+p.title}><Art project={p}/><span>{p.title}</span></button>)}</div>
    </div>
  </section>
}
function ProjectLibrary({projects,onDetails}) {
  const [filter,setFilter]=useState('All'),[query,setQuery]=useState(''),[sort,setSort]=useState('featured')
  const filtered=useMemo(()=>projects.filter(p=>(filter==='All'||p.category===filter)&&[p.title,p.type,p.description,...(p.tags||[])].join(' ').toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>sort==='name'?a.title.localeCompare(b.title):sort==='category'?a.category.localeCompare(b.category):0),[projects,filter,query,sort])
  return <section className="v4-shell v4-section v4-library" id="development"><div className="v4-section-head"><div><p className="v4-kicker"><LayoutGrid size={17}/> Project library</p><h2>Ideas into <em>reality.</em></h2></div><span className="v4-result-count" role="status">{filtered.length} of {projects.length} projects</span></div>
    <div className="v4-toolbar"><div className="v4-filters" aria-label="Project filters">{['All','Games','Web','Software'].map(category=><button key={category} aria-pressed={filter===category} className={filter===category?'active':''} onClick={()=>setFilter(category)}>{category}<span>{category==='All'?projects.length:projects.filter(p=>p.category===category).length}</span></button>)}</div><div className="v4-search-controls"><label className="v4-search"><Search size={18}/><input aria-label="Search projects" placeholder="Search projects or technologies…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={16}/></button>}</label><select aria-label="Sort projects" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Portfolio order</option><option value="name">Name A–Z</option><option value="category">Category</option></select></div></div>
    {!filtered.length?<div className="v4-empty"><Search size={32}/><h3>No matching projects</h3><p>Try another search or category.</p><Action secondary onClick={()=>{setQuery('');setFilter('All')}}>Clear filters</Action></div>:<div className="v4-project-grid">{filtered.map(p=><ProjectCard key={p.id} project={p} onDetails={onDetails}/>)}</div>}
  </section>
}
function About({content}) {
  return <section className="v4-about" id="about"><div className="v4-shell v4-section">
    <div className="v4-section-head"><div><p className="v4-kicker"><Terminal size={17}/> Developer profile</p><h2>Behind the <em>build.</em></h2></div></div>
    <div className="v4-about-grid"><article className="v4-profile"><div className="v4-profile-heading"><div className="v4-profile-mark"><img src="/hm.svg" alt=""/></div><div><h3>{content.name}</h3><p>{content.headline}</p></div></div><p className="v4-bio">{content.bio}</p><div className="v4-profile-location"><MapPin size={17}/>{content.location}</div><div className="v4-actions"><Action href={content.github} secondary icon={Github}>GitHub</Action><Action href={content.linkedin} secondary icon={Linkedin}>LinkedIn</Action></div></article>
      <div className="v4-skills">{content.skills.map(({name,skills},i)=>{const Icon=skillIcons[i%skillIcons.length];return <article className="v4-skill" key={name+i}><span className="v4-skill-icon"><Icon size={24}/></span><h3>{name}</h3><TagList tags={skills}/></article>})}</div>
    </div>
  </div></section>
}
function Contact({content}) {
  const [copied,setCopied]=useState(false)
  async function copy(){try{await navigator.clipboard.writeText(content.email);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setCopied(false)}}
  return <section className="v4-shell v4-section" id="contact"><div className="v4-contact"><div><p className="v4-kicker"><Mail size={17}/> Get in touch</p><h2>{content.contactHeading}</h2><p>{content.contactText}</p><div className="v4-email"><Mail size={16}/><a href={'mailto:'+content.email}>{content.email}</a><button aria-label={copied?'Email copied':'Copy email'} onClick={copy} title={copied?'Copied':'Copy email'}>{copied?<Check size={18}/>:<Copy size={18}/>}</button><span role="status" className="v4-copy-status">{copied?'Copied!':''}</span></div></div><a className="v4-contact-arrow" href={'mailto:'+content.email} aria-label="Email me"><ArrowUpRight size={67}/></a></div><NearView fallback={<p>Contact form loading when visible…</p>}><React.Suspense fallback={<p>Loading contact form…</p>}><ContactForm/></React.Suspense></NearView></section>
}
function App(){
  const [searchOpen,setSearchOpen]=useState(false);
  const [theme,setTheme]=useState(()=>localStorage.getItem('hm-theme')==='light'?'light':'dark')
  const [content,setContent]=useState(()=>normalizeContent(null)),[menu,setMenu]=useState(false),[selected,setSelected]=useState(null),[activeSection,setActiveSection]=useState('home'),[showTop,setShowTop]=useState(false)
  const closeDialog=React.useCallback(()=>setSelected(null),[])
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('hm-theme',theme);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#080b12':'#eff3f8')},[theme])
  useEffect(()=>{let alive=true;const load=()=>import('./firebase.js').then(m=>m.loadContent()).then(c=>{if(alive&&c&&Array.isArray(c.projects))setContent(normalizeContent(c))}).catch(()=>{});const id=window.requestIdleCallback?window.requestIdleCallback(load,{timeout:1800}):setTimeout(load,350);return()=>{alive=false;window.cancelIdleCallback?window.cancelIdleCallback(id):clearTimeout(id)}},[])
  useEffect(()=>{const update=()=>{setShowTop(window.scrollY>750);const sections=[...navLinks.map(([,id])=>id),'contact'];let id='home';for(const key of sections){const e=document.getElementById(key);if(e&&e.getBoundingClientRect().top<160)id=key}setActiveSection(id)};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[])
  const featured=content.projects.filter(p=>p.featured)
  const flagship=content.projects.find(p=>p.category==='Games'&&p.featured)||content.projects.find(p=>p.category==='Games')
  const liveCount=content.projects.filter(p=>safeLink(p.demo)).length
  useEffect(()=>{const key=e=>{if(e.key==='Escape'){setMenu(false);setSearchOpen(false)}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearchOpen(v=>!v)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
  return <><a className="skip-link" href="#main">Skip to content</a><div className="v4-site">
    <Header content={content} theme={theme} onTheme={()=>setTheme(t=>t==='dark'?'light':'dark')} active={activeSection} menu={menu} setMenu={setMenu} onSearch={()=>setSearchOpen(true)}/>
    <main id="main"><Hero content={content} flagship={flagship} liveCount={liveCount} onDetails={setSelected}/><TechnologyStrip skills={content.skills}/><Featured projects={featured} onDetails={setSelected}/><ProjectLibrary projects={content.projects} onDetails={setSelected}/><About content={content}/><Journey content={content}/><GitHubActivity content={content}/><DeveloperTerminal content={content}/><Journal/><Services/><Contact content={content}/></main>
    <div className="v4-shell"><NearView><React.Suspense fallback={null}><AnalyticsConsent/></React.Suspense></NearView></div><footer className="v4-footer"><div className="v4-shell v4-footer-inner"><Logo name={content.name}/><p>© {new Date().getFullYear()} {content.name} · <a href="/journal/">Journal</a> · <a href="/ur/" lang="ur">اردو</a></p><InstallButton/><div className="v4-footer-links">{safeLink(content.github)&&<a aria-label="GitHub" href={safeLink(content.github)} {...external}><Github size={20}/></a>}{safeLink(content.linkedin)&&<a aria-label="LinkedIn" href={safeLink(content.linkedin)} {...external}><Linkedin size={20}/></a>}<a aria-label="Email" href={'mailto:'+content.email}><Mail size={20}/></a><a aria-label="Admin access" href="/admin"><Lock size={17}/></a></div></div></footer>
    {showTop&&<a className="v4-back-top" aria-label="Back to top" href="#home"><ArrowUp size={22}/></a>}
  </div><SearchPalette content={content} open={searchOpen} onClose={()=>setSearchOpen(false)} onDetails={setSelected}/>{selected&&<ProjectDialog key={selected.id} project={selected} onClose={closeDialog}/>}</>
}
if(!location.pathname.startsWith('/admin')&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
document.getElementById('root').classList.remove('brand-static');document.querySelectorAll('link[href="/brand.css"]').forEach(el=>el.remove());
createRoot(document.getElementById('root')).render(/^\/admin\/?$/.test(location.pathname)?<React.Suspense fallback={<div className="v6-loading" role="status"><img src="/hm.svg" alt="Hamza Memon" width="76" height="76"/><span>Loading administration…</span><i/></div>}><Admin/></React.Suspense>:<App/>)
