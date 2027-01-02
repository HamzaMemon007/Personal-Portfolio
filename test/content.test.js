import test from 'node:test'
import assert from 'node:assert/strict'
import {defaultContent} from '../src/data.js'
import {normalizeContent,validateContent,safeLink,safeImage} from '../src/content.js'
test('legacy content keeps all projects and gains editable defaults',()=>{
 const old={...defaultContent,name:'Existing published name'}
 const merged=normalizeContent(old)
 assert.equal(merged.name,old.name)
 assert.deepEqual(merged.projects,old.projects)
 assert.equal(merged.skills.length,4)
 assert.equal(validateContent(merged),merged)
})
test('new dashboard fields survive normalization',()=>{
 const c=normalizeContent({...defaultContent,tagline:'My updated tagline',skills:[{name:'New',skills:['React']}],email:'test@example.com'})
 assert.equal(c.tagline,'My updated tagline')
 assert.equal(c.skills[0].name,'New')
 assert.equal(c.email,'test@example.com')
 assert.doesNotThrow(()=>validateContent(c))
})
test('disallows malicious links and invalid project records',()=>{
 assert.equal(safeLink('javascript:alert(1)'),'')
 assert.equal(safeImage('art/mafia.webp'),'/art/mafia.webp')
 assert.throws(()=>validateContent({...normalizeContent(null),projects:[{...defaultContent.projects[0],demo:'javascript:alert(1)'}]}))
 assert.throws(()=>validateContent({...normalizeContent(null),projects:[defaultContent.projects[0],defaultContent.projects[0]]}))
})
test('catalogue migration upgrades legacy demo addresses without replacing custom edits',async()=>{
 const {legacyProjects}=await import('../src/legacy-projects.js')
 const original=legacyProjects.map(p=>({...p}))
 original[1].description='My custom editorial description'
 const next=normalizeContent({name:'Custom name',projects:original})
 assert.equal(next.name,'Custom name')
 assert.equal(next.projects[1].description,'My custom editorial description')
 assert.equal(next.projects[1].demo,'https://bistro-bliss-hm007.web.app')
 assert.equal(next.projects[1].image,'art/bistro.webp')
 assert.equal(next.projects[1].featured,true)
 assert.equal(next.projects.length,6)
 const edited=normalizeContent({...next,projects:next.projects.map(p=>p.id==='bistro'?{...p,image:''}:p)})
 assert.equal(edited.projects[1].image,'')
})
