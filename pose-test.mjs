import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {AnimationMixer,Vector3,LoopOnce} from 'three'
import assert from 'node:assert/strict'
const file=fs.readFileSync('public/guide/presenter.glb')
const {scene,animations}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
const mixer=new AnimationMixer(scene)
for(const clip of animations){
 const action=mixer.clipAction(clip)
 action.setLoop(LoopOnce,1);action.clampWhenFinished=true;action.play()
}
const pose=frame=>{mixer.setTime((frame-1)/24);scene.updateMatrixWorld(true)}
const pos=node=>node.getWorldPosition(new Vector3())
const hand=scene.getObjectByName('Hand')
const index=hand.children.find(o=>o.name.startsWith('Knuckle'))
const tip=index.children.find(o=>o.name.startsWith('Middle')).children.find(o=>o.name.startsWith('End'))
for(const frame of [1,41]){
 pose(frame)
 for(const wrist of [hand,scene.getObjectByName('Hand001')]){
 const thumb=wrist.children.find(o=>o.name.startsWith('Thumb'))
 const fingers=wrist.children.filter(o=>o.name.startsWith('Knuckle'))
 assert(pos(thumb).y>pos(fingers[3]).y,'Welcome thumbs should face upward')
 }
}
for(const frame of [20,60]){
 pose(frame)
 const delta=pos(tip).sub(pos(index)).normalize()
 console.log('Index direction at frame',frame,delta.toArray())
 assert(frame===20?delta.x<-.9:delta.y<-.9)
 const head=scene.getObjectByName('Head'),start=head.quaternion.clone()
 pose(frame+7)
 assert(head.quaternion.angleTo(start)>.1)
}
