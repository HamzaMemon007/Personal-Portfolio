import {defaultContent,skillGroups} from './data.js'

export const contentDefaults = {
  ...defaultContent,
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
  return {...contentDefaults,...c,projects:Array.isArray(c.projects)?c.projects:contentDefaults.projects,skills:Array.isArray(c.skills)?c.skills:contentDefaults.skills}
}
export function safeLink(value){
  if(typeof value!=='string'||!value.trim())return ''
  try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}
}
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
    if(p.demo&&!safeLink(p.demo)||p.source&&!safeLink(p.source)||p.image&&!safeImage(p.image))throw Error('Check project links and artwork URLs for '+p.title+'.')
  }
  if(c.skills.some(g=>!g.name?.trim()||!Array.isArray(g.skills)||!g.skills.length))throw Error('Each skill group requires a name and at least one skill.')
  return c
}
