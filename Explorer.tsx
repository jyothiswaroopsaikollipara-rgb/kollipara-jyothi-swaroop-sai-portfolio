import React,{useState,useRef,useEffect} from 'react'
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Layers3,Orbit,ScanFace,Bus,Clock,Boxes,ShieldCheck,FileText,ChartColumn,Users,Grid3x3,QrCode,Coins,PanelTop,Leaf,Pause,Play} from 'lucide-react'
import {FaLinkedin as SiLinkedin} from "react-icons/fa"
import {projects,skills,person} from './data'
import {Evidence} from "./Recognition"
import Tour from './Tour'
import './explorer.css'
const chapters=['Guided tour','Projects','Skill globe']
const icons=[Boxes,Bus,Clock,ShieldCheck,FileText,ChartColumn,Users,Grid3x3,QrCode,Coins,PanelTop,Leaf]
const num=(n:number)=>String(n+1).padStart(2,'0')
function Arrows({n,size,go}){return <div className="arrows"><button aria-label="Previous" onClick={()=>go((n+size-1)%size)}><ChevronLeft/></button><span>{num(n)} / {size.toString().padStart(2,'0')}</span><button aria-label="Next" onClick={()=>go((n+1)%size)}><ChevronRight/></button></div>}
function Gallery({inspect}){
 const [n,go]=useState(0),q=projects[n],len=projects.length
 const origin=useRef(0),swiped=useRef(false)
 return <><div className="copy" aria-live="polite"><div className="overline">{q[1]} / {q[2]}</div><h2>{q[0]}</h2><p>{q[4]}</p><aside>{q[3]}</aside><Evidence project={q[0]}/><div className="actions"><button className="primary" onClick={()=>inspect(q)}>View details <ArrowUpRight/></button><a href="#projects">All projects <ArrowRight/></a></div></div>
 <div className="rack" onPointerDown={e=>{swiped.current=false;origin.current=e.clientX}} onPointerUp={e=>{let diff=e.clientX-origin.current;if(Math.abs(diff)>45)swiped.current=true;if(swiped.current)go((n+len+(diff>0?-1:1))%len)}}>
 {projects.map((item,i)=>{const d=(i-n+len+5)%len-5,Icon=icons[i]||Boxes;return <button key={item[0]} tabIndex={Math.abs(d)>1?-1:0} aria-hidden={Math.abs(d)>1} style={{'--d':d,'--abs':Math.abs(d),zIndex:10-Math.abs(d),opacity:Math.abs(d)>1?0:1,pointerEvents:Math.abs(d)>1?'none':'auto'} as React.CSSProperties} className="folio" onClick={e=>{if(!swiped.current||e.detail===0)d===0?inspect(q):go(i)}}><small>PROJECT / {num(i)}</small><div><Icon/></div><b>{item[0]}</b><ArrowUpRight/></button>})}
 <Arrows n={n} size={len} go={go}/></div></>
}
function Globe(){
 const [n,go]=useState(0),[running,run]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)
 const sphere=useRef<HTMLDivElement>(null),theta=useRef(0),drag=useRef<number|null>(null)
 const groups=Object.entries(skills),tags=groups.flatMap(([k,v],group)=>v.split(', ').map(name=>({name,group})))
 useEffect(()=>{let frame=0,t=performance.now()
 function draw(now){if(!sphere.current)return
 if(running&&drag.current===null)theta.current+=Math.min(40,now-t)*.00024;t=now
 Array.from(sphere.current.children).forEach((node:HTMLElement,i)=>{let y=1-(2*i+1)/tags.length,r=Math.sqrt(1-y*y),a=i*2.39996+theta.current,z=Math.cos(a)*r
 node.style.left=(50+42*Math.sin(a)*r)+'%';node.style.top=(50+y*43)+'%';node.style.transform='translate(-50%,-50%) scale('+(0.81+.24*z)+')';node.style.opacity=String(.58+.42*z);node.style.zIndex=String(Math.round(100+z*100))})
 if(running)frame=requestAnimationFrame(draw)}
 draw(t);const el=sphere.current!;function move(e){if(drag.current===null)return;theta.current+=(e.clientX-drag.current)*.012;drag.current=e.clientX;if(!running)draw(performance.now())}
 el.addEventListener('pointermove',move);return()=>{cancelAnimationFrame(frame);el.removeEventListener('pointermove',move)}},[running,n])
 return <><div className="copy"><div className="overline">Technical skills / {num(n)}</div><h2>{groups[n][0]}</h2><p>{groups[n][1]}</p><Arrows n={n} size={groups.length} go={i=>{go(i);theta.current=-tags.findIndex(t=>t.group===i)*2.39996}}/><a href="#skills">All technical skills <ArrowRight/></a></div>
 <div className="planet"><div ref={sphere} className="globe" aria-hidden="true" onPointerDown={e=>{drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onLostPointerCapture={()=>drag.current=null}>{tags.map(({name,group})=><span key={name} className={group===n?'shine':''}>{name}</span>)}</div><button onClick={()=>run(!running)}>{running?<Pause/>:<Play/>} {running?'Pause':'Rotate'} globe</button></div></>
}
export default function Explorer({inspect}){
 const [chapter,open]=useState(0)
 return <div className="museum" id="explorer"><div className="sky"/>{chapter===0?<Tour explorer inspect={inspect}/>:<div className="room" key={chapter}>{chapter===1?<Gallery inspect={inspect}/>:<Globe/>}</div>}
 <div className="chapters">{chapters.map((x,i)=>{const I=[ScanFace,Layers3,Orbit][i];return <button key={x} aria-current={chapter===i?'step':undefined} onClick={()=>open(i)}><I/><span>{num(i)}</span>{x}</button>})}<a href="#about">About me ↓</a></div></div>
}
