import {defaultContent,skillGroups} from './data.js'
import {legacyProjects} from './legacy-projects.js'
import {caseStudies,careerTimeline} from './experience.js'

export const contentDefaults = {
  ...defaultContent,
  catalogueVersion:3,
  cvUrl:'/Hamza-Memon-CV.pdf',
  timeline:careerTimeline,
  tagline:'Building games. Engineering experiences.',
  location:'Karachi, Pakistan',
  github:'https://github.com/HamzaMemon007',
  linkedin:'https://www.linkedin.com/in/hamza-memon-2b4b84341/',
  email:'hd656556@gmail.com',
  contactHeading:"Let's build something.",
  contactText:'Have a project in mind? Get in touch.',
  skills:skillGroups.map(([name,skills])=>({name,skills}))
}
export const categories=['Games','Web','Software']
export function normalizeContent(saved){
  const c=saved&&typeof saved==='object'?saved:{}
  const projects=Array.isArray(c.projects)?c.projects.map(p=>{
    if(c.catalogueVersion>=3)return p
    const previous=legacyProjects.find(x=>x.id===p.id),next=defaultContent.projects.find(x=>x.id===p.id)
    if(!previous||!next)return p
    const updated={...p}
    for(const key of ['title','type','description','detail','tags','demo','source','image','preview','featured','status']){
      if(next[key]!==undefined&&JSON.stringify(p[key])===JSON.stringify(previous[key]))updated[key]=next[key]
    }
    return updated
  }):contentDefaults.projects
  return {...contentDefaults,...c,catalogueVersion:3,projects:projects.map(p=>({...p,caseStudy:p.caseStudy===undefined?caseStudies[p.id]||{problem:'',features:[],approach:'',outcome:''}:p.caseStudy})),timeline:Array.isArray(c.timeline)?c.timeline:careerTimeline,skills:Array.isArray(c.skills)?c.skills:contentDefaults.skills}
}
export function safeLink(value){
  if(typeof value!=='string'||!value.trim())return ''
  try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}
}
export function safeCv(value){return value==='/Hamza-Memon-CV.pdf'?value:safeLink(value)}
export function safeImage(value){
  if(typeof value!=='string')return ''
  return /^(\/?art\/[\w.-]+)$/.test(value)?'/'+value.replace(/^\//,''):safeLink(value)
}
export function validateContent(c){
  for(const field of ['name','headline','bio','tagline','location','contactHeading','contactText']) if(typeof c[field]!=='string'||!c[field].trim())throw Error('Complete all profile and contact text fields.')
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email))throw Error('Enter a valid contact email.')
  for(const key of ['github','linkedin'])if(c[key]&&!safeLink(c[key]))throw Error('Social links must start with https:// or http://.')
  if(c.projects.length>50)throw Error('A maximum of 50 projects is supported.')
  const ids=new Set()
  for(const p of c.projects){
    if(!p.id||ids.has(p.id))throw Error('Project IDs must be unique.')
    ids.add(p.id)
    if(!p.title?.trim()||!p.type?.trim()||!p.description?.trim()||!categories.includes(p.category)||!Array.isArray(p.tags))throw Error('Complete title, category, type and description for every project.')
    if(p.demo&&!safeLink(p.demo)||p.source&&!safeLink(p.source)||p.image&&!safeImage(p.image)||p.preview&&!safeImage(p.preview))throw Error('Check project links and artwork URLs for '+p.title+'.')
  }
  if(c.cvPdf!==undefined&&c.cvPdf!==''&&(typeof c.cvPdf!=='string'||c.cvPdf.length>400000||!/^JVBERi0[A-Za-z0-9+/=]*$/.test(c.cvPdf)))throw Error('Invalid PDF or exceeds 300 KB.')
  if(c.cvUrl&&!safeCv(c.cvUrl))throw Error('Use the bundled CV path or a valid HTTPS link.')
  if(!Array.isArray(c.timeline)||c.timeline.length>30||c.timeline.some(t=>!t.period?.trim()||!t.title?.trim()||!t.description?.trim()))throw Error('Complete each career timeline entry.')
  if(c.projects.some(p=>p.caseStudy&&(!Array.isArray(p.caseStudy.features)||p.caseStudy.features.some(f=>typeof f!=='string'))))throw Error('Project case study features must be a list of text.')
  if(c.skills.some(g=>!g.name?.trim()||!Array.isArray(g.skills)||!g.skills.length))throw Error('Each skill group requires a name and at least one skill.')
  return c
}
