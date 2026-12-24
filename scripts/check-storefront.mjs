// Check the exact public Gumroad links without creating carts or placing orders.
import {readFile} from 'node:fs/promises'
const seller='https://2829597162198.gumroad.com'
const expected = new Map([
 ['iahexq','Cozy Lo-Fi Study'],['vdskofz','Minimal Clean Dark'],
 ['srtuuc','Pastel Gaming'],['fbtktz','Streamer SFX 100']
])
const overlay=await readFile(new URL('../public/overlay/index.html',import.meta.url),'utf8')
const sound=await readFile(new URL('../public/soundboard/index.html',import.meta.url),'utf8')
const links=[...overlay.matchAll(/\['([^']+)','[^']+','([a-z]+)','([a-z]+)','[^']+','#/g)].map(([,name,id,tag])=>({name,id,query:'?utm_source=openpick&utm_medium=overlay&utm_campaign='+tag}))
const id=sound.match(/gumroad\.com\/l\/([a-z]+)/)?.[1]
links.push({name:'Streamer SFX 100',id,query:''})
if(new Set(links.map(l=>l.id)).size!==expected.size)throw Error('Missing or duplicate product links')
for(const {id,name,query} of links){
 try{
  if(expected.get(id)!==name)throw Error('Unexpected product mapping')
  const res=await fetch(seller+'/l/'+id+query,{signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw Error('HTTP '+res.status)
  const html=(await res.text()).replaceAll('&quot;','"')
  if(!html.includes('property="og:title" content="'+name)||!html.includes('"is_published":true')||!html.includes('"is_compliance_blocked":false')||!html.includes('"price_cents":1200,'))throw Error('Check title, publication status, price or page format')
  console.log('Published · $12 · '+name)
 }catch(e){console.error(name+': '+e.message);process.exitCode=1}
}
