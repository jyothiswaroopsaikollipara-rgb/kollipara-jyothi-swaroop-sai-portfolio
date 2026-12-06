import assert from 'node:assert/strict'
import {projects,profiles} from './data'
assert.equal(new Set(projects.map(x=>x[0])).size,projects.length)
for(const row of projects){
 assert(row.slice(0,9).every(Boolean)&&row.length>=9)
 if(row[9])assert.equal(new URL(row[9]).hostname,'github.com')
 if(row[10])assert.equal(new URL(row[10]).protocol,'https:')
}
for(const url of Object.values(profiles))assert.equal(new URL(url).protocol,'https:')
console.log(projects.length,'project records validated')
import {statSync} from 'node:fs'
assert.equal(statSync('public/depth.bin').size,8881)
assert(statSync('public/swaroop.webp').size>1024)
import {person,skills,certificates} from './data'
assert(!Object.values(skills).join().includes('AWS'))
assert.equal(certificates.length,3)
assert(statSync('public'+person.resume).size>1000)
for(let n=1;n<=80;n++)assert(statSync('public/guide/'+String(n).padStart(2,'0')+'.webp').size>1000)
