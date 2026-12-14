import React,{useLayoutEffect,useMemo,useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {useGLTF} from '@react-three/drei/core/Gltf.js'
import {AnimationMixer,Group,MathUtils,LoopOnce} from 'three'

function Figure({frame}:{frame:number}){
 const {scene,animations}=useGLTF('/guide/presenter.glb')
 const group=useRef<Group>(null)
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

 // Update the animation when the gesture frame changes, not on every render.
 useLayoutEffect(()=>{
  mixer.setTime((frame-1)/24)
 },[frame,mixer])

 useFrame(({pointer},dt)=>{
  if(group.current){
   group.current.rotation.y=MathUtils.damp(group.current.rotation.y,pointer.x*.26,5,dt)
  }
 })

 return <group ref={group} scale={1}><primitive object={scene}/></group>
}

export default function LiveGuide({frame}:{frame:number}){
 return <Canvas
  dpr={[1,1.6]}
  camera={{position:[0,1.18,5.15],fov:23.6}}
  onCreated={({camera})=>camera.lookAt(0,1.03,0)}
 >
  <hemisphereLight color="#f4f2ea" intensity={1.35} groundColor="#a8a6c2"/>
  <directionalLight position={[0,3.5,4.5]} intensity={3.1} color="#f5f3ee"/>
  <directionalLight position={[-3,2,2]} intensity={1.1} color="#b9a8e8"/>
  <directionalLight color="#d6ee72" position={[2,2,-2]} intensity={1.2}/>
  <Figure frame={frame}/>
 </Canvas>
}
