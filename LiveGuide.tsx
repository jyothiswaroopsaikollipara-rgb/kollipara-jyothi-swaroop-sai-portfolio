import React,{useMemo,useEffect,useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {useGLTF} from '@react-three/drei/core/Gltf.js'
import {AnimationMixer,Group,MathUtils,LoopOnce} from 'three'
function Figure({frame,ready}){
 const {scene,animations}=useGLTF('/guide/presenter.glb')
 const group=useRef<Group>(null)
 const mixer=useMemo(()=>{
 const m=new AnimationMixer(scene)
 for(const clip of animations){const act=m.clipAction(clip);act.setLoop(LoopOnce,1);act.clampWhenFinished=true;act.play()}
 return m},[scene,animations])
 useEffect(()=>{ready(true);return()=>{ready(false)}},[])
 useFrame(({pointer},dt)=>{mixer.setTime((frame-1)/24);group.current.rotation.y=MathUtils.damp(group.current.rotation.y,pointer.x*.26,5,dt)})
 return <group ref={group}><primitive object={scene}/></group>
}
export default function LiveGuide(props){
 return <Canvas dpr={[1,1.6]} camera={{position:[0,1.12,5],fov:23.6}} onCreated={({camera})=>camera.lookAt(0,.95,0)}>
 <hemisphereLight intensity={1.3} groundColor="#c2a18d"/><directionalLight position={[-3,4,4]} intensity={2.3}/><directionalLight color="#ffbd85" position={[2,2,-2]} intensity={4}/><Figure {...props}/></Canvas>
}
