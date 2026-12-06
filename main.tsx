import './explorer.css'
import {FaLinkedin as SiLinkedin} from "react-icons/fa"
import {SiLeetcode,SiGithub,SiCodeforces,SiCodechef} from 'react-icons/si'
import Recognition,{Evidence} from "./Recognition"
import React,{useState as state,useEffect,lazy,Suspense,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight,ArrowUpRight,Download,MapPin,Box,BriefcaseBusiness,Menu,X,CodeXml,Database,BrainCircuit,Layers,Terminal,Cloud,ChevronDown,Mail,ArrowDown,Pause,Play} from 'lucide-react'
import {person as p,github,legacy,profiles,skills,projects,experience as exp,virtual,education,leadership,certificates} from './data'
import Tour from './Tour'
import Portrait from './Portrait'
import '@fontsource-variable/inter/index.css'
import './style.css'
import {Analytics} from '@vercel/analytics/react'
const Explorer=lazy(()=>import("./Explorer"))
const sections=['Home','About','Skills','Experience','Projects','Achievements','Education','Certifications','Contact']
function Links({q}){return <div className="row">{q[9]&&<a href={q[9]}>GitHub <ArrowUpRight/></a>}{q[10]&&<a href={q[10]}>Live demo <ArrowUpRight/></a>}</div>}
function Archive({item,select}){
 const [filter,set]=state('All Projects'),ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{if(item)ref.current.showModal()},[item])
 const card=(q)=><article key={q[0]}><small>{q[1]} • {q[2]}</small><h3>{q[0]}</h3><p>{q[4]}</p><aside>{q[3]}</aside><Evidence project={q[0]}/><Links q={q}/><button onClick={()=>select(q)}>View details <ArrowRight/></button></article>
 return <section id="projects"><small>Selected work</small><h2>Featured projects</h2><div className="cards">{[projects[0],projects[3],projects[2]].map(card)}</div><h2>Project archive</h2><div className="filters">{['All Projects','Software Development','Full Stack','AI/ML','Data Science','In Development'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>set(f)}>{f}</button>)}</div><div className="cards">{projects.filter(q=>filter==='All Projects'||q[1]===filter||q[2]===filter).map(card)}</div><div className="row"><a href={github+'?tab=repositories'}>View GitHub projects ↗</a><a href={legacy}>Earlier repositories ↗</a></div>
 <dialog ref={ref} aria-labelledby="detail" onClose={()=>select(null)}>{item&&<><button className="close" aria-label="Close" onClick={()=>ref.current.close()}><X/></button><small>{item[2]}</small><h2 id="detail">{item[0]}</h2>{[['Problem',5],['Objective',4],['Architecture',6],['Technologies',3],['Features and my contribution',7],['Challenge and takeaway',8]].map(([k,n])=><div key={k}><b>{k}</b><p>{item[n]}</p></div>)}{item[0]==="US Disaster Declarations"&&<img width="100%" loading="lazy" src="/disasters.png" alt="FEMA Power BI dashboard"/>}<Evidence project={item[0]}/><Links q={item}/></>}</dialog></section>}
function Contact(){
 const [msg,set]=state(''),[busy,wait]=state(false)
 async function submit(e){e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget)),body=data.message+'\n\n'+data.name+' · '+data.email
 if(Object.values(data).some(v=>!String(v).trim()))return set('Please fill in every field.')
 wait(true)
 try{if(p.endpoint){const res=await fetch(p.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!res.ok)throw Error();set('Message submitted.')}
 else if(p.email){location.href='mailto:'+p.email+'?subject='+encodeURIComponent(String(data.subject))+'&body='+encodeURIComponent(body);set('Send the draft in your email app.')}
 else{await navigator.clipboard.writeText(data.subject+'\n'+body);set('Draft copied. No message was sent.')}}catch{set('Could not complete that action. Your draft is still here.')}finally{wait(false)}}
 return <section id="contact"><small>Contact</small><h2>Let’s Build Something Meaningful.</h2><div className="split"><div><p>{p.location} · Andhra Pradesh</p><a href={github}>GitHub profile ↗</a><p>{p.linkedin?<a href={p.linkedin}>LinkedIn ↗</a>:'LinkedIn pending'}</p>{p.email?<a href={'mailto:'+p.email}>{p.email}</a>:'Email pending'}{p.phone&&<p>{p.phone}</p>}<p><Resume/></p></div><form onSubmit={submit}>{['Name','Email','Subject','Message'].map(x=><label key={x}>{x}{x==='Message'?<textarea required name="message"/>:<input required type={x==='Email'?'email':'text'} name={x.toLowerCase()}/>}</label>)}{!p.email&&!p.endpoint&&<p>Direct delivery is pending. You can copy your draft below.</p>}<button disabled={busy} className="primary">{p.endpoint?'Send message':p.email?'Open email app':'Copy draft'} <ArrowRight/></button><p role="status">{msg}</p></form></div></section>}
function Resume(){return p.resume?<a download href={p.resume}><Download/> Download Resume</a>:<button disabled title="Resume pending"><Download/> Resume pending</button>}
function Rows({title,items}){return <section id={title.toLowerCase()}><h2>{title}</h2>{items.map(x=><div key={x} className="line"><b>{x.split('|')[0]}</b><span>{x.split('|')[1]}</span></div>)}</section>}
function App(){
 const [item,select]=state(null),[explore,set]=state(location.hash==="#explorer"),[menu,toggle]=state(false),[active,mark]=state('Home')
 useEffect(()=>{const f=()=>mark(sections.filter(x=>document.getElementById(x.toLowerCase()).getBoundingClientRect().top<160).pop()||'Home');window.addEventListener('scroll',f);f();return()=>window.removeEventListener('scroll',f)},[])
 return <><header onKeyDown={e=>e.key==='Escape'&&toggle(false)}><div className="wrap bar"><a className="brand" href="#home"><CodeXml/>Swaroop<span>.</span></a><nav className={menu?'open':''}>{sections.map((x,i)=><a key={x} className={(active===x?'on ':'')+([5,6,7].includes(i)?'more':'')} onClick={()=>toggle(false)} href={'#'+x.toLowerCase()}>{x}</a>)}</nav>
 <div className="switch">{['Recruiter','Explorer'].map((x,i)=><button key={x} aria-pressed={explore===!!i} onClick={()=>{set(!!i);toggle(false);history.replaceState(null,"",i?"#explorer":"#home");window.scrollTo(0,0)}}>{i?<Box/>:<BriefcaseBusiness/>}{x}</button>)}</div><button aria-label="Navigation" aria-expanded={menu} className="menu" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main className="wrap"><div id="home">{explore?<Suspense fallback={<div style={{minHeight:"80vh"}}>Loading Explorer…</div>}><Explorer inspect={select}/></Suspense>:<Tour inspect={select}/>}</div>
 <section id="about"><div className="aboutPortrait"><Portrait/></div><small>01 / About me</small><h2>{p.name}</h2><b>Aspiring Software Development Engineer · Data Science Enthusiast · Problem Solver</b><p>I’m a fourth-year Computer Science and Data Science student at PVPSIT with a 9.2/10 CGPA. Java, algorithms and database systems underpin my full-stack work. At DTCC I applied them to trade reconciliation. My other projects explore machine learning, generative AI and everyday problems like finding a bus in Vijayawada.</p><div className="journey">{['PVPSIT','Java & DSA','DTCC','Projects','Team leadership','SDE career goal'].map((x,i)=><a key={x} href={'#'+['education','skills','experience','projects','achievements','contact'][i]}>{x}</a>)}</div></section>
 <section id="skills"><h2>Technical skills</h2><div className="cards">{Object.entries(skills).map(([k,v],i)=>{const Icon=[Terminal,Layers,Database,BrainCircuit,Cloud,CodeXml][i];return <article key={k}><Icon/><h3>{k}</h3><p>{v}</p></article>})}</div></section>
 <section id="experience"><h2>Experience</h2><article><small>{exp[1]}</small><h3>{exp[0]}</h3><p>{exp[2]}</p><aside>{exp[3]}</aside></article><h3>Virtual internships</h3>{virtual.map(x=><div className="line" key={x}>{x}</div>)}</section><Archive item={item} select={select}/><Recognition inspect={select}/><Rows title="Education" items={education}/><Rows title="Certifications" items={certificates}/>
 <section><h2>Coding profiles</h2><div className="profiles">{Object.entries(profiles).map(([x,url])=><a key={x} href={url}>{React.createElement(({GitHub:SiGithub,LeetCode:SiLeetcode,Codeforces:SiCodeforces,CodeChef:SiCodechef})[x])}{x}{x==="LeetCode"&&<span>300+ problems solved</span>}<small>Visit profile ↗</small></a>)}</div></section><Contact/><footer>{p.name}<a href="#home">Back to top ↑</a></footer></main><Analytics/></>}
createRoot(document.getElementById('root')).render(<App/>)
