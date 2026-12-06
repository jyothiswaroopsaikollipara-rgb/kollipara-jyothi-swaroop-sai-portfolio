import {writeFileSync} from 'node:fs'
const host=process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
if(host){
 const origin=new URL('https://'+host).origin
 writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
 writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+origin+'/</loc></url></urlset>')
}
