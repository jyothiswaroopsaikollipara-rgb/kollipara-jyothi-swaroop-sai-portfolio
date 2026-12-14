import React,{useCallback,useEffect,useMemo,useRef,useState,Suspense,lazy} from 'react'
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Download,Mail,Play,MapPin} from 'lucide-react'
import {FaLinkedin,FaGithub} from 'react-icons/fa'
import {person as p,github,projects} from './data'
import {Evidence} from './Recognition'
import './tour.css'

const Live=lazy(()=>import('./LiveGuide'))
const path=(i:number)=>'/guide/'+String(i).padStart(2,'0')+'.webp'
const range=(a:number,b:number)=>Array.from({length:Math.abs(a-b)+1},(_,i)=>a+i*Math.sign(b-a))
type Gesture='wave'|'nod'|'point'|'present'|'idle'

class Guard extends React.Component<any>{
  state={err:false}
  static getDerivedStateFromError(){return {err:true}}
  componentDidCatch(){this.props.off()}
  render(){return this.state.err?null:this.props.children}
}

function greeting(){
  const hour=new Date().getHours()
  return hour<12?'Good morning':hour<17?'Good afternoon':'Good evening'
}

export default function Tour({inspect,explorer=false}:{inspect:(project:any)=>void,explorer?:boolean}){
  const [n,index]=useState(explorer?0:-1)
  const [frame,setFrame]=useState(1)
  const [live,setLive]=useState(()=>!!document.createElement('canvas').getContext('webgl2'))
  const [visible,ready]=useState(false)
  const [busy,wait]=useState(false)
  const [stacked,stack]=useState(()=>matchMedia('(max-width: 760px)').matches)
  const [role,setRole]=useState<'recruiter'|'student'|null>(null)
  const [gesture,setGesture]=useState<Gesture>(explorer?'point':'wave')
  const [greet]=useState(greeting)
  const offset=stacked?40:0

  useEffect(()=>{
    const media=matchMedia('(max-width: 760px)')
    const change=()=>stack(media.matches)
    media.addEventListener('change',change)
    return()=>media.removeEventListener('change',change)
  },[])

  const timer=useRef<number>(0)
  const q=projects[n]
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  const onLiveReady=useCallback(()=>ready(true),[])

  const speech=useMemo(()=>{
    if(q)return {
      title:`${q[0]} · ${q[1]}`,
      body:`${q[4]} ${q[7]}`,
      hint:'I’m pointing this project out. Choose “Show me” for the key details.'
    }
    if(!role)return {
      title:`${greet}, I’m Swaroop.`,
      body:'Welcome to my portfolio. I’ll guide you through my work, experience and learning journey.',
      hint:'Who are you visiting as? I’ll tailor the highlights for you.'
    }
    if(role==='recruiter')return {
      title:'Recruiter view',
      body:'I’ll highlight my DTCC experience, engineering skills, selected projects and achievements.',
      hint:'Start with the project walkthrough or jump directly to experience and résumé.'
    }
    return {
      title:'Student view',
      body:'I’ll highlight my education, hands-on projects, technical skills and what I’m learning.',
      hint:'Choose a project walkthrough or jump to education and projects.'
    }
  },[q,role,greet])

  function animate(seq:number[],done=()=>{}){
    clearTimeout(timer.current)
    if(reduce){
      setFrame(seq[seq.length-1])
      done()
      return
    }
    let j=0
    const tick=()=>{
      setFrame(seq[j++])
      if(j<seq.length)timer.current=window.setTimeout(tick,38)
      else done()
    }
    tick()
  }

  useEffect(()=>{
    if(explorer){
      setGesture('point')
      animate(range(1,20))
    }else{
      setGesture('wave')
      animate(range(1,7),()=>{
        timer.current=window.setTimeout(()=>{
          setGesture('present')
          animate(range(7,34))
        },1100)
      })
    }
    return()=>clearTimeout(timer.current)
  },[])

  useEffect(()=>{
    if(reduce||live)return
    const warm=()=>{
      for(let i=2;i<=34;i++){
        const img=new Image()
        img.fetchPriority='low'
        img.src=path(offset+i)
      }
    }
    if(explorer||q)warm()
    else{
      const id=window.setTimeout(warm,1200)
      return()=>clearTimeout(id)
    }
  },[offset,reduce,live,!!q])

  function go(next:number){
    if(busy)return
    index(next)
    setGesture(next<0?'present':'point')
    animate(next<0?range(frame,34):[...range(frame,7),...range(8,20)])
  }

  function choose(next:'recruiter'|'student'){
    setRole(next)
    setGesture(next==='recruiter'?'present':'nod')
    animate(next==='recruiter'?range(frame,34):[...range(frame,27),...range(28,34)])
  }

  function show(){
    if(busy)return
    wait(true)
    setGesture('present')
    animate([...range(frame,34),...range(33,20)],()=>{
      wait(false)
      inspect(q)
    })
  }

  function jump(hash:string,action:Gesture='point'){
    setGesture(action)
    animate(range(frame,action==='nod'?27:20))
    document.querySelector(hash)?.scrollIntoView({behavior:reduce?'auto':'smooth'})
    history.replaceState(null,'',hash)
  }

  return <div className={'tour '+(explorer?'immersive':'')+(q?' presenting':'')}>
    <div className="script">
      {q?<>
        <div className="tourNav">
          <button disabled={busy} aria-label="Previous project" onClick={()=>go((n+projects.length-1)%projects.length)}><ChevronLeft/></button>
          <select aria-label="Choose a project" disabled={busy} value={n} onChange={e=>go(+e.target.value)}>
            {projects.map(([name],i)=><option value={i} key={name}>{String(i+1).padStart(2,'0')} · {name}</option>)}
          </select>
          <button disabled={busy} aria-label="Next project" onClick={()=>go((n+1)%projects.length)}><ChevronRight/></button>
        </div>
        <div className="projectPitch">
          <small>PROJECT {n+1} / {projects.length}　·　{q[1]}　·　{q[2]}</small>
          <h2>{q[0]}</h2>
          <p>{q[4]}</p>
          <aside>{q[3]}</aside>
          <Evidence project={q[0]}/>
        </div>
        <strong>Want to see how it works?</strong>
        <div className="actions">
          <button className="primary" disabled={busy} onClick={show}>{busy?'Opening…':'Yes, show me'} <ArrowUpRight/></button>
          <button disabled={busy} onClick={()=>go((n+1)%projects.length)}>Next project <ArrowRight/></button>
        </div>
        <div className="tourLinks">
          <button disabled={busy} onClick={()=>go(-1)}>Introduction</button>
          <a href="#projects">All projects</a>
          <a download href={p.resume}><Download/> Résumé</a>
        </div>
      </>:<>
        <div className="guideBubble" aria-live="polite">
          <span className="bubbleLabel">{role?`${role} tour`:'PORTFOLIO GUIDE'}</span>
          <h2>{speech.title}</h2>
          <p>{speech.body}</p>
          <small>{speech.hint}</small>
        </div>

        {!explorer&&!role?<>
          <div className="actions roleChoices">
            <button className="primary" onClick={()=>choose('recruiter')}>I’m a recruiter <ArrowRight/></button>
            <button onClick={()=>choose('student')}>I’m a student <ArrowRight/></button>
          </div>
          <button className="skipIntro" onClick={()=>{setRole('student');setGesture('idle');setFrame(34)}}>Skip the guide</button>
        </>:<>
          <div className="eyebrow"><i/>Available for opportunities</div>
          <h1>Engineering Ideas<br/>Into <em>Intelligent<br/>Solutions.</em></h1>
          <p>I’m <strong>Swaroop</strong>, a Computer Science and Data Science student at PVPSIT. At DTCC, I wrote Java code to match trades and flag discrepancies. My projects range from inventory systems to a bilingual bus route assistant.</p>
          <div className="facts"><b>9.2 CGPA</b><b>300+ DSA problems</b><b>2027 graduate</b></div>
          <div className="actions">
            <button className="primary" onClick={()=>go(0)}><Play/> Start project tour</button>
            <a className="secondary" download href={p.resume}><Download/> Download résumé</a>
          </div>
          <div className="tourLinks quickJumps">
            <button onClick={()=>jump('#experience','point')}>Experience</button>
            <button onClick={()=>jump('#projects','present')}>Projects</button>
            <button onClick={()=>jump('#achievements','present')}>Achievements</button>
            <button onClick={()=>jump('#education','nod')}>Education</button>
          </div>
          <div className="meta">
            <span><MapPin/>{p.location}</span>
            <a href={github}><FaGithub/> GitHub</a>
            <a href={p.linkedin}><FaLinkedin/> LinkedIn</a>
            <a href="#contact"><Mail/> Contact</a>
          </div>
        </>}
      </>}
    </div>

    <div className="stage">
      <div className="stageLight"/>
      <div className="floor"/>
      <img hidden={visible&&live} src={path(offset+frame)} fetchPriority="high" alt="Animated portfolio guide" draggable={false}/>
      {live&&<div className="live">
        <Guard off={()=>{setLive(false);ready(false)}}>
          <Suspense fallback={<div className="modelFallback">Loading live guide…</div>}>
            <Live frame={offset+frame} gesture={gesture} ready={onLiveReady}/>
          </Suspense>
        </Guard>
      </div>}
      {!live&&<button className="liveEnable" onClick={()=>setLive(true)}>Enable Live 3D</button>}
    </div>
  </div>
}
