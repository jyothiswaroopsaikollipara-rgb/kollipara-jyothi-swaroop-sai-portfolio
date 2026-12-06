import React from 'react'
export function Plate({i}:{i:number}){return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" width="1200" height="680">
<defs>
<linearGradient id={'edge'+i}><stop stopColor="#e6cba4"/><stop offset=".08" stopColor="#fe8849"/><stop offset=".42" stopColor="#302822"/><stop offset=".5" stopColor="#fea575"/><stop offset=".56" stopColor="#742c19"/><stop offset=".94" stopColor="#fe8b4d"/><stop offset="1" stopColor="#f2e3ce"/></linearGradient>
<linearGradient id={'face'+i} x2=".8" y2="1"><stop stopColor={i===1?'#ebd5b5':'#6f2b18'}/><stop offset=".36" stopColor={i===1?'#fe8748':'#fe8545'}/><stop offset=".74" stopColor={i===1?'#fe8849':'#3d342c'}/><stop offset="1" stopColor="#fe9c68"/></linearGradient>
<pattern id={'grid'+i} width="41" height="24" patternUnits="userSpaceOnUse"><path d="M0 12L20.5 0 41 12 20.5 24Z" fill="none" stroke="#f1e1cb" strokeOpacity=".17"/></pattern>
</defs>
<path d="M60 151V175Q60 188 81 200L275 311Q300 325 325 311L519 200Q540 188 540 175V151Z" fill={'url(#edge'+i+')'} stroke="#fea677" strokeWidth="2"/>
{['url(#face'+i+')','url(#grid'+i+')'].map((f,k)=><path key={f} d="M81 132L275 21Q300 7 325 21L519 132Q561 156 519 180L325 291Q300 305 275 291L81 180Q39 156 81 132Z" fill={f} stroke="#efdec6" strokeWidth={k?1:3}/>)}
<g transform="translate(300 156) scale(1 .573) rotate(45)">
<rect x="-154" y="-154" width="308" height="308" rx="20" fill="none" stroke="#eddabf" opacity=".68"/>
{!i&&<path d="M-54 -46 L-103 2 -54 50 M54 -46L103 2 54 50 M14 -78L-14 78" stroke="white" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none"/>}</g>
{[0,1,2].map(n=><circle key={n} cx={104+n*10} cy={206+n*5.7} r="2.7" fill="#f0e0c8"/>)}
</svg>}
export function Still(){return <div className="still">{[2,1,0].map(i=><div key={i} style={{top:5+i*17+'%'}}><Plate i={i}/></div>)}</div>}
