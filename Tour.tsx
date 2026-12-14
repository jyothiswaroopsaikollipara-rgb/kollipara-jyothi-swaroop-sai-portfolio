import React,{useState,useRef,useEffect} from 'react'
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Download,Mail,Play,MapPin} from 'lucide-react'
import {FaLinkedin,FaGithub} from 'react-icons/fa'
import {person as p,github,projects} from './data'
import {Evidence} from './Recognition'
import './tour.css'

const path=i=>'/guide/'+String(i).padStart(2,'0')+'.webp'
const range=(a,b)=>Array.from({length:Math.abs(a-b)+1},(_,i)=>a+i*Math.sign(b-a))

export default function Tour({inspect,explorer=false}){
 const [n,index]=useState(explorer?0:-1)
 const [frame,set]=useState(1)
 const [busy,wait]=useState(false)
 const [pose,setPose]=useState<'welcome'|'point'|'present'>('point')
 const [stacked,stack]=useState(()=>matchMedia('(max-width: 760px)').matches)
 const offset=stacked?40:0

 useEffect(()=>{
  const media=matchMedia('(max-width: 760px)')
  const change=()=>stack(media.matches)
  media.addEventListener('change',change)
  return()=>media.removeEventListener('change',change)
 },[])

 const timer=useRef(0)
 const q=projects[n]
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches

 function animate(seq:number[],done=()=>{}){
  clearTimeout(timer.current)
  if(reduce){set(seq[seq.length-1]);done();return}
  let j=0
  function tick(){
   set(seq[j++])
   if(j<seq.length)timer.current=window.setTimeout(tick,38)
   else done()
  }
  tick()
 }

 // Preload and play the same Studio animation in Recruiter and Explorer.
 useEffect(()=>{
  if(reduce)return
  for(let i=2;i<=34;i++){
   const img=new Image()
   img.fetchPriority='low'
   img.src=path(offset+i)
  }
 },[offset,reduce])

 useEffect(()=>{
  setPose('point')
  animate(range(1,20))
  return()=>clearTimeout(timer.current)
 },[])

 function go(next){
  if(busy)return
  index(next)
  setPose(next===-1?'welcome':'point')
  animate(next===-1?range(frame,1):[...range(frame,7),...range(8,20)])
 }

 function yes(){
  if(busy)return
  wait(true)
  setPose('present')
  animate([...range(20,34),...range(33,20)],()=>{
   wait(false)
   inspect(q)
  })
 }

 function gesture(action:'welcome'|'point'|'present'){
  if(busy)return
  setPose(action)
  const sequence=action==='welcome'
   ? [...range(frame,7),...range(8,1)]
   : range(frame,action==='point'?20:34)
  animate(sequence)
 }

 function pointToWork(){
  if(busy)return
  if(n<0){go(0);return}
  gesture('point')
 }

 function presentDetails(){
  if(n>=0){yes();return}
  if(busy)return
  wait(true)
  index(0)
  setPose('present')
  animate([...range(frame,7),...range(8,20),...range(21,34)],()=>{
   wait(false)
   inspect(projects[0])
  })
 }

 function nextGesture(){
  const order=['welcome','point','present'] as const
  gesture(order[(order.indexOf(pose)+1)%order.length])
 }

 return <div className={'tour '+(explorer?'immersive':'')+(q?' presenting':'')}>
  <div className="script">
   {q ? <>
    <div className="tourNav">
     <button disabled={busy} aria-label="Previous project" onClick={()=>go((n+projects.length-1)%projects.length)}><ChevronLeft/></button>
     <select aria-label="Choose a project" disabled={busy} value={n} onChange={e=>go(+e.target.value)}>
      {projects.map(([name],i)=><option value={i} key={name}>{String(i+1).padStart(2,'0')} · {name}</option>)}
     </select>
     <button disabled={busy} aria-label="Next project in selector" onClick={()=>go((n+1)%projects.length)}><ChevronRight/></button>
    </div>
    <div aria-live="polite" className="projectPitch">
     <small>PROJECT {n+1} / {projects.length}　·　{q[1]}　·　{q[2]}</small>
     <h2>{q[0]}</h2>
     <p>{q[4]}</p>
     <aside>{q[3]}</aside>
     <Evidence project={q[0]}/>
    </div>
    <strong>Want to see how it works?</strong>
    <div className="actions">
     <button className="primary" disabled={busy} onClick={yes}>{busy?'Opening…':'Yes, show me'} <ArrowUpRight/></button>
     <button disabled={busy} onClick={()=>go((n+1)%projects.length)}>Next project <ArrowRight/></button>
    </div>
    <div className="tourLinks">
     <button disabled={busy} onClick={()=>go(-1)}>Introduction</button>
     <a href="#projects">All projects</a>
     <a download href={p.resume}><Download/> Résumé</a>
    </div>
   </> : <>
    <div className="eyebrow"><i/>Available for opportunities</div>
    <h1>Engineering Ideas<br/>Into <em>Intelligent<br/>Solutions.</em></h1>
    <p>I’m <strong>Swaroop</strong>, a Computer Science and Data Science student at PVPSIT. At DTCC, I wrote Java code to match trades and flag discrepancies. My projects range from inventory systems to a bilingual bus route assistant.</p>
    <div className="facts"><b>9.2 CGPA</b><b>300+ DSA problems</b><b>2027 graduate</b></div>
    <div className="actions">
     <button className="primary" onClick={()=>go(0)}><Play/> Start project tour</button>
     <a className="secondary" download href={p.resume}><Download/> Download résumé</a>
    </div>
    <div className="meta">
     <span><MapPin/>{p.location}</span>
     <a href={github}><FaGithub/> GitHub</a>
     <a href={p.linkedin}><FaLinkedin/> LinkedIn</a>
     <a href="#contact"><Mail/> Contact</a>
    </div>
   </>}
  </div>

  <div className="stage">
   <div className="stageLight"/>
   <div className="floor"/>
   <img src={path(offset+frame)} fetchPriority="high" alt="Animated project guide in a black tuxedo" draggable={false}/>
   <div className="stageButtons" role="group" aria-label="Studio presenter controls">
    {!reduce && <button aria-label="Replay gesture" disabled={busy} onClick={()=>animate(q?[...range(20,4),...range(5,20)]:[...range(1,8),...range(7,1)])}><Play/> Replay</button>}
    <button disabled={busy} onClick={()=>gesture('welcome')}>Welcome</button>
    <button disabled={busy} onClick={pointToWork}>{q?'Point to project':'Point to projects'}</button>
    <button disabled={busy} onClick={presentDetails}>Present details</button>
    <button disabled={busy} onClick={nextGesture}>Next gesture</button>
   </div>
  </div>
 </div>
}
