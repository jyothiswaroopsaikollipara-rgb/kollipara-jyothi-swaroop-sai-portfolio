import React from 'react'
import {ArrowUpRight,ArrowRight,Trophy,Users} from 'lucide-react'
import {milestones,projects} from './data'
export function Evidence({project}){
 const m=milestones.find(x=>x.related===project)
 return m?<a className="evidence" href={m.link}>{project==='Threat Analyzer'?<Trophy/>:<Users/>}{m.title}<ArrowUpRight/></a>:null
}
export default function Recognition({inspect}){
 return <section id="achievements"><small>Recognition & campus life</small><h2>Achievements & leadership</h2><div className="cards recognition">{milestones.map(m=><article key={m.title}><small>{m.kind}</small><h3>{m.title}</h3><p>{m.detail}</p><div className="row">{m.related&&<button onClick={()=>inspect(projects.find(p=>p[0]===m.related))}>{m.related}<ArrowRight/></button>}{m.anchor&&<a href={'#'+m.anchor}>Related skills <ArrowRight/></a>}{m.coding&&<a href={m.coding}>LeetCode <ArrowUpRight/></a>}{m.link&&<a href={m.link}>LinkedIn <ArrowUpRight/></a>}</div></article>)}</div></section>
}
