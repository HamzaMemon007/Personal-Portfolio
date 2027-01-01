import test from 'node:test'
import assert from 'node:assert/strict'
import {defaultContent} from '../src/data.js'
import {readFileSync} from 'node:fs'
test('project catalogue has unique IDs and valid public links',()=>{let ids=new Set();for(const p of defaultContent.projects){assert(!ids.has(p.id));ids.add(p.id);assert(p.title&&p.description&&p.tags.length);for(const l of [p.demo,p.source].filter(Boolean)){assert.equal(new URL(l).protocol,'https:');assert(!l.includes('hamzamemon.online'));assert(!l.endsWith('/Mafia-Game'));}}})
test('deployment target is isolated',()=>assert.equal(JSON.parse(readFileSync('.firebaserc','utf8')).projects.default,'my-portfolio-5ec25'))
test('art assets exist',()=>{for(const name of ['hero','mafia'])assert(readFileSync('public/art/'+name+'.webp').length>1000)})
