const mode=document.body.className,q=new URLSearchParams(location.search)
const accent='#'+(/^#?[a-f0-9]{6}$/i.test(q.get('accent'))?q.get('accent').replace('#',''):'ff598a')
document.body.style.setProperty('--a',accent)
const titles={'starting-soon':'Starting Soon','pomodoro-timer':'Focus','brb':'Be Right Back',ending:'Thanks for Watching','webcam-frame':'LIVE'}
const title=Array.from(q.get('title')?.trim()||titles[mode]).slice(0,32).join('')
if(mode==='webcam-frame'){
 document.body.innerHTML='<div class="frame"><div class="badge"></div></div>'
 document.querySelector('.badge').textContent=title
}else{
 document.body.innerHTML='<canvas width="1920" height="1080"></canvas><main><small></small><h1></h1><output></output></main><footer>✦　 N I G H T　 D R I V E　 ✦</footer>'
 const label=document.querySelector('small'),h=document.querySelector('h1'),out=document.querySelector('output')
 h.textContent=title
 function fit(){
  h.style.fontSize=''
  if(h.offsetWidth>innerWidth*.9) h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*innerWidth*.89/h.offsetWidth+'px'
 }
 fit();addEventListener('resize',fit)
 const minutes=(key,d)=>{const n=Number(q.get(key));return n>0&&n<=180?Math.ceil(n*60):d*60}
 const pomo=mode==='pomodoro-timer',duration=minutes('min',pomo?25:5),cycle=duration+minutes('break',5),start=Date.now()
 if(mode==='ending'){
  label.textContent='Stream offline'
  out.textContent=Array.from(q.get('handle')||'@yourchannel').slice(0,32).join('')
 }else if(mode==='brb') label.textContent='Intermission'
 else{
  function tick(){
   const elapsed=Math.floor((Date.now()-start)/1000),t=pomo?elapsed%cycle:elapsed
   const rest=pomo&&t>=duration,left=Math.max(0,(rest?cycle:duration)-t)
   if(pomo){label.textContent='Session '+(1+Math.floor(elapsed/cycle));const s=rest?'Break':title;if(h.textContent!==s){h.textContent=s;fit()}}
   else label.textContent=left?'Stream countdown':'Going live'
   out.textContent=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':')
  }
  tick();setInterval(tick,250)
 }
 const c=document.querySelector('canvas').getContext('2d')
 let seed=52
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const sky=c.createLinearGradient(0,0,0,810)
 sky.addColorStop(0,'#070921');sky.addColorStop(.56,'#39205b');sky.addColorStop(1,accent)
 c.fillStyle=sky;c.fillRect(0,0,1920,810)
 for(let i=0;i<620;i++){c.fillStyle='rgba(255,255,255,'+random()+')';const r=random()*3;c.fillRect(random()*1920,random()*700,r,r)}
 const sun=c.createLinearGradient(0,160,0,800)
 sun.addColorStop(0,'#ffe8a0');sun.addColorStop(.6,accent);sun.addColorStop(1,'#912581')
 c.save();c.beginPath();c.arc(960,490,330,0,7);c.clip();c.fillStyle=sun;c.fillRect(600,150,720,220)
 for(let y=370;y<820;y+=30)c.fillRect(600,y,720,29-(y-370)/19)
 c.restore()
 for(let layer=0;layer<3;layer++){
  c.beginPath();c.moveTo(0,810)
  for(let x=0;x<=1940;x+=20)c.lineTo(x,765+layer*26-Math.abs(x-960)*(.36-layer*.085)*(1+.21*Math.sin(x/72+layer))-random()*48)
  c.lineTo(1920,810);c.fillStyle=['#452057','#251441','#100f29'][layer];c.fill();c.strokeStyle=accent+'70';c.stroke()
 }
 function grid(ms){
  c.fillStyle='#0d0b24';c.fillRect(0,810,1920,270);c.strokeStyle=accent+'99';c.lineWidth=2;c.beginPath()
  for(let i=-32;i<=32;i++){c.moveTo(960+i*32,810);c.lineTo(960+i*228,1080)}
  for(let i=0;i<12;i++){let y=810+270*((i+ms/1600%1)/12)**3;c.moveTo(0,y);c.lineTo(1920,y)}
  c.stroke();requestAnimationFrame(grid)
 }
 grid(0)
}
