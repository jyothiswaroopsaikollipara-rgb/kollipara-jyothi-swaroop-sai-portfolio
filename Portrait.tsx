import React,{useState,useRef,useEffect} from 'react'
import {ChevronLeft,ChevronRight,ScanFace,RotateCcw} from 'lucide-react'

// Orthographic portrait relief. The untouched upload supplies the UV texture.
// The grid stores relative depth estimated from the single front view.
const outline='M0 484 L10 396 Q14 363 27 351 Q47 332 102 319 L147 295 L164 276 L164 245 L153 210 Q140 216 136 205 Q124 171 135 155 Q119 114 151 76 Q196 11 270 65 Q306 90 295 154 Q302 169 291 205 Q287 215 277 210 L265 241 L266 282 L282 301 L314 318 Q390 333 397 351 L413 419 L413 531 H0 Z'
const w=413,h=531
function project(ctx:CanvasRenderingContext2D,tex:ImageData,depth:Int8Array,angle:number,dots:boolean){
 const radians=angle*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians)
 const frame=ctx.createImageData(w,h),pixels=new Uint32Array(frame.data.buffer),source=new Uint32Array(tex.data.buffer)
 for(let y=0;y<h;y++){
 const row=Math.min(105,Math.floor(y/5)),k=y/5-row
 let prev=0
 for(let i=0;i<83;i++){
 const z=depth[i*107+row]*(1-k)+depth[i*107+row+1]*k
 const x=5*i,px=206+(x-206)*cos+(z+28)*sin
 if(i&&px>prev){
 for(let u=Math.max(0,Math.ceil(prev));u<Math.min(w,px);u++){
 const sx=Math.round(x-5+5*(u-prev)/(px-prev))
 if(!dots)pixels[y*w+u]=source[y*w+sx]
 else if(y%3===0&&sx%3===0&&tex.data[(y*w+sx)*4+3]>128){
 const l=tex.data[(y*w+sx)*4+1]
 const off=(y*w+u)*4
 frame.data.set([255,133+l*.45,74+l*.55,Math.min(255,Math.max(10,(l-40)*1.55))],off)
 }
 }
 }
 prev=px
 }
 }
 ctx.putImageData(frame,0,0)
}
export default function Portrait(){
 const canvas=useRef<HTMLCanvasElement>(null),[angle,turn]=useState(0),[dots,set]=useState(false),[data,load]=useState<any>(null),[failed,fail]=useState(false)
 useEffect(()=>{const image=new Image();image.src='/swaroop.webp'
 Promise.all([image.decode(),fetch('/depth.bin').then(r=>r.arrayBuffer())]).then(([,b])=>{
 if(b.byteLength!==8881)throw Error()
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d')!
 ctx.clip(new Path2D(outline));ctx.drawImage(image,0,0)
 load([ctx.getImageData(0,0,w,h),new Int8Array(b)])
 }).catch(()=>fail(true))},[])
 useEffect(()=>{if(data&&canvas.current)project(canvas.current.getContext('2d')!,data[0],data[1],angle,dots)},[angle,dots,data])
 const rotate=(a:number)=>turn(Math.min(10,Math.max(-10,a)))
 return <div className="exhibit"><div className="dial"><div className={'disc '+(dots?'point':'')}><canvas ref={canvas} width={w} height={h} aria-label="Interactive depth portrait of Kollipara Jyothi Swaroop Sai" role="img" onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{if(e.buttons||e.pointerType==='touch'){const r=e.currentTarget.getBoundingClientRect();rotate(25*((e.clientX-r.left)/r.width-.5))}}}/>{failed&&<img src="/swaroop.webp" alt="Swaroop Sai"/>}</div></div>
 {!failed&&<div className="sculptControls"><button aria-label="Turn portrait left" onClick={()=>rotate(angle-5)}><ChevronLeft/></button><button aria-label="Center portrait" onClick={()=>turn(0)}><RotateCcw/> Reset</button><button aria-label="Turn portrait right" onClick={()=>rotate(angle+5)}><ChevronRight/></button><button aria-pressed={dots} onClick={()=>set(!dots)}><ScanFace/>{dots?'Photo':'Point cloud'}</button></div>}</div>
}
