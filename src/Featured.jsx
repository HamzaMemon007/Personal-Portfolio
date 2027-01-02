import React,{useEffect,useRef,useState} from 'react'
import {Gamepad2,Pause,Play,ChevronLeft,ChevronRight,Monitor,ArrowUpRight} from 'lucide-react'
import {Swiper,SwiperSlide} from 'swiper/react'
import {A11y,Keyboard,Autoplay} from 'swiper/modules'
import 'swiper/css'
export default function Featured({projects,onDetails,Art,Status,Action,TagList}) {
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
