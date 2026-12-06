import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Plate} from './Art'
import fs from 'node:fs'
for(let i=0;i<3;i++)fs.writeFileSync('public/'+i+'.svg',renderToStaticMarkup(<Plate i={i}/>))
