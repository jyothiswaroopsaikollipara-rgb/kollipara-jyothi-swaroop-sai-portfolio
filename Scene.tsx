import React,{useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {useTexture} from '@react-three/drei/core/Texture.js';import {RoundedBox} from '@react-three/drei/core/RoundedBox.js'
import * as T from 'three'
function Stack({explore,ready}){
 const group=useRef<T.Group>(null),maps=useTexture(['/0.svg','/1.svg','/2.svg'],ready)
 useFrame(({pointer,clock},dt)=>{let g=group.current;if(!g)return
 g.rotation.y=T.MathUtils.damp(g.rotation.y,pointer.x*.24,4,dt)
 g.rotation.x=T.MathUtils.damp(g.rotation.x,-pointer.y*.18,4,dt)
 g.position.y=Math.sin(clock.elapsedTime*.85)*.085})
 return <group ref={group}>{maps.map((m,i)=>{m.colorSpace=T.SRGBColorSpace;return <group key={i} position={[0,(1-i)*(explore?1.34:1.02),.32-i*.32]} onClick={e=>{if(e.uv&&Math.abs(e.uv.x-.5)/.4+Math.abs(e.uv.y-.5)/.45>1)return;e.stopPropagation();location.hash=['projects','skills','experience'][i]}}>
 <RoundedBox args={[3.15,.13,3.15]} radius={.06} rotation={[.61,.785,0,'XYZ']} position={[0,.08,-.12]}><meshStandardMaterial color="#fe955c" emissive="#473d34"/></RoundedBox>
 <mesh position={[0,0,1.6]}><planeGeometry args={[6,3.4]}/><meshBasicMaterial map={m} transparent depthWrite={false} toneMapped={false}/></mesh></group>})}</group>}
export default function Scene({explore,ready}){return <Canvas camera={{position:[0,0,24],fov:14.7}} dpr={[1,2]} gl={{alpha:true}}><ambientLight intensity={2}/><Stack explore={explore} ready={ready}/></Canvas>}
