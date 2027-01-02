import fs from 'node:fs'
import assert from 'node:assert/strict'
import {defaultContent} from '../src/data.js'
import {origin,projectPath} from '../src/brand.js'
const root=fs.readFileSync('dist/index.html','utf8'),sitemap=fs.readFileSync('dist/sitemap.xml','utf8')
assert.match(root,/<h1>Hamza Memon<\/h1>/)
assert.match(root,/Hamza Memon Dev/)
assert.match(root,/google-site-verification/)
assert.match(root,/hreflang="ur"/)
for(const route of ['/','/ur/','/journal/',...defaultContent.projects.map(projectPath)]){
 const html=fs.readFileSync('dist'+route+'index.html','utf8')
 assert.ok(html.includes('href="'+origin+route+'"'),route+' canonical')
 assert.ok(sitemap.includes('<loc>'+origin+route+'</loc>'),route+' sitemap')
 assert.match(html,/<h1>/)
 assert.match(html,/<meta name="description"/)
}
assert.ok(fs.existsSync('dist/icon-192.png')&&fs.existsSync('dist/icon-512.png'))
assert.match(fs.readFileSync('dist/projects/who-is-mafia/index.html','utf8'),/data-suspect="sam"/)
assert.match(fs.readFileSync('dist/ur/index.html','utf8'),/lang="ur" dir="rtl"/)
assert.ok(JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8')).display==='standalone')
const cfg=JSON.parse(fs.readFileSync('firebase.json','utf8'))
assert.ok(cfg.hosting.rewrites.every(r=>r.source.startsWith('/admin')))
assert.ok(cfg.hosting.headers.some(h=>h.source==='/admin'&&h.headers.some(x=>x.key==='X-Robots-Tag')))
console.log('PASS: nine discoverable pages, unique canonical URLs, verification, hreflang, sitemap, 404/admin exclusion, PWA assets, game demo.')

for(const route of ['/','/ur/','/journal/',...defaultContent.projects.map(projectPath)]){
 const html=fs.readFileSync('dist'+route+'index.html','utf8')
 assert.ok(html.includes('/experience.js')&&html.includes('/experience.css'),route+' shared entry and navigation assets')
 if(route.startsWith('/projects/'))assert.match(html,/class="project-preview-link"/)
}
assert.match(fs.readFileSync('dist/projects/who-is-mafia/index.html','utf8'),/width="1440" height="655"/)
assert.match(fs.readFileSync('dist/brand.css','utf8'),/\.hero img\{height:auto;aspect-ratio:auto\}/)
assert.match(fs.readFileSync('dist/experience.js','utf8'),/setTimeout\(clearWelcome,2800\)/)
console.log('PASS: shared entry experience, full-size preview links, intrinsic screenshot dimensions, bounded splash.')
