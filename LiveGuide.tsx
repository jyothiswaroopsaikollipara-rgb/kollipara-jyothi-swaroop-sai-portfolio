import React,{useEffect,useLayoutEffect,useMemo,useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {useGLTF} from '@react-three/drei/core/Gltf.js'
import {AnimationMixer,Group,MathUtils,LoopOnce,Euler} from 'three'

type Gesture='wave'|'nod'|'point'|'present'|'idle'

function Figure({frame,gesture,ready}:{frame:number,gesture:Gesture,ready?:()=>void}){
  const {scene,animations}=useGLTF('/guide/presenter.glb')
  const group=useRef<Group>(null)
  const head=useMemo(()=>scene.getObjectByName('Head'),[scene])
  const hand=useMemo(()=>scene.getObjectByName('Hand.001'),[scene])
  const headBase=useRef(new Euler())
  const handBase=useRef(new Euler())
  const gestureAt=useRef(performance.now())

  const mixer=useMemo(()=>{
    const m=new AnimationMixer(scene)
    for(const clip of animations){
      const action=m.clipAction(clip)
      action.setLoop(LoopOnce,1)
      action.clampWhenFinished=true
      action.play()
    }
    return m
  },[scene,animations])

  useLayoutEffect(()=>{
    mixer.setTime((frame-1)/24)
    if(head)headBase.current.copy(head.rotation)
    if(hand)handBase.current.copy(hand.rotation)
  },[frame,mixer])

  useEffect(()=>{ready?.()},[ready])
  useEffect(()=>{gestureAt.current=performance.now()},[gesture])

  useFrame(({pointer},dt)=>{
    if(group.current){
      group.current.rotation.y=MathUtils.damp(group.current.rotation.y,pointer.x*.26,5,dt)
    }

    const t=(performance.now()-gestureAt.current)/1000
    if(head){
      head.rotation.copy(headBase.current)
      if(gesture==='nod')head.rotation.x+=Math.sin(t*5.2)*.065*Math.exp(-t*.7)
    }
    if(hand){
      hand.rotation.copy(handBase.current)
      if(gesture==='wave')hand.rotation.z+=Math.sin(t*7.5)*.22*Math.min(1,t*2.5)*Math.exp(-t*.45)
    }
  })

  return <group ref={group} scale={1}><primitive object={scene}/></group>
}

export default function LiveGuide({frame,gesture,ready}:{frame:number,gesture:Gesture,ready?:()=>void}){
  return <Canvas
    dpr={[1,1.6]}
    camera={{position:[0,1.18,5.6],fov:23.6}}
    onCreated={({camera})=>camera.lookAt(0,1.03,0)}
  >
    <hemisphereLight color="#f4f2ea" intensity={1.35} groundColor="#a8a6c2"/>
    <directionalLight position={[0,3.5,4.5]} intensity={3.1} color="#f5f3ee"/>
    <directionalLight position={[-3,2,2]} intensity={1.1} color="#b9a8e8"/>
    <directionalLight color="#d6ee72" position={[2,2,-2]} intensity={1.2}/>
    <Figure frame={frame} gesture={gesture} ready={ready}/>
  </Canvas>
}
