const $=s=>document.querySelector(s)
const root=document.documentElement
// Draw a low-contrast star field and layered light trails behind the glass.
function sky(){
 const c=$('#sky'),w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2)
 c.width=w*d;c.height=h*d
 const ctx=c.getContext('2d');ctx.scale(d,d)
 let seed=76
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 for(let n=0;n<420;n++){
  ctx.fillStyle='rgba(177,159,255,'+random()*.72+')'
  ctx.beginPath();ctx.arc(w*random(),h*random(),random()**3*1.4+.2,0,7);ctx.fill()
 }
 const grad=ctx.createLinearGradient(0,0,w,0)
 ;['#441cff77','#422df420','#4422fb70','#3d6eff','#af32ff'].forEach((col,i)=>grad.addColorStop(i/4,col))
 ctx.strokeStyle=grad
 for(let i=0;i<52;i++){
  const t=i/52
  ctx.globalAlpha=i===23?.88:.045
  ctx.lineWidth=i===23?1.3:.7
  ctx.shadowColor='#713cff';ctx.shadowBlur=i===23?15:0
  ctx.beginPath();ctx.moveTo(0,h*(.66+t*.22))
  ctx.bezierCurveTo(w*.34,h*(1.24-t*.36),w*.42,h*(.4+t*.9),w*1.08,h*(.68-t*.28));ctx.stroke()
 }
}
sky();window.addEventListener('resize',sky)
if(!matchMedia('(prefers-reduced-motion:reduce)').matches) $('#home').onpointermove=e=>$('.art').style.setProperty('--angle',((e.clientX/innerWidth-.5)*14)+'deg')
function theme(t){root.classList.toggle('light',t==='light');$('#theme').setAttribute('aria-pressed',t==='light')}
theme(localStorage.theme)
$('#theme').onclick=()=>{localStorage.theme=root.classList.contains('light')?'dark':'light';theme(localStorage.theme)}
function menu(show){$('nav').classList.toggle('open',show);$('#toggle').setAttribute('aria-expanded',show);$('#toggle').textContent=show?'×':'☰'}
$('#toggle').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function track(){
 let id='home'
 for(const el of document.querySelectorAll('main section'))if(el.getBoundingClientRect().top<innerHeight*.38)id=el.id
 if(scrollY+innerHeight>=document.body.scrollHeight-4)id='contact'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
}
window.addEventListener('scroll',track);track()
const skills=[['Programming','C · C++ · Python · JavaScript'],['Frontend','HTML · CSS · React · Tailwind CSS'],['Backend & databases','Node.js · Express.js · MongoDB · MySQL'],['Development tools','Git · GitHub · VS Code'],['Web platforms','WordPress · Shopify · WooCommerce'],['Currently learning','Data structures & algorithms · Full-stack development · AI/ML']]
$('#stack').innerHTML=skills.map(([k,v])=>'<div class="panel"><h3>'+k+'</h3><p>'+v+'</p></div>').join('')
const offerings=[['Website development','Responsive portfolios and business websites.'],['Full-stack development','Web apps with accounts, APIs and databases.'],['WordPress development','Page layouts, content updates and site setup.'],['Shopify & WooCommerce','Product catalogues, storefronts and checkout setup.'],['Landing pages','Focused product and campaign pages.'],['Logo & graphic design','Brand marks, social graphics and promotional assets.'],['Website maintenance','Bug fixes, layout repairs and content updates.'],['Frontend development','Responsive interfaces and reusable React components.']]
$('#offers').innerHTML=offerings.map(([k,v])=>'<a href="#contact"><h3>'+k+' ↗</h3><p>'+v+'</p></a>').join('')
document.querySelectorAll('#offers a').forEach((a,i)=>a.onclick=()=>$('#message').elements.subject.value=offerings[i][0]+' enquiry')
// Editable project list. Each card opens an accessible native dialog.
const campus='<svg viewBox="0 0 500 275"><path fill="#8fb880" d="M0 194h500v81H0z"/><path fill="#fff3d5" d="M210 190h80l115 85H95z"/><path fill="#9e5240" d="M33 82h434v119H33z"/><path fill="#71332c" d="M177 42h146v164H177z"/>'+Array.from({length:24},(_,i)=>'<rect fill="#23364a" x="'+(46+(i%4)*32+(i>=12?301:0))+'" y="'+(95+Math.floor(i%12/4)*33)+'" width="22" height="21"/>').join('')+'<text fill="white" x="250" y="94" text-anchor="middle" font-size="31">AKGEC</text><path fill="#20273d" d="M212 206v-53a38 38 0 0 1 76 0v53z"/></svg>'
const projects=[
['CampusConnect AI','React · Express · MongoDB','','<img src="dashboard-000.png" alt="Placement dashboard">','Students can check sample company eligibility, track applications and log solved DSA problems. The dashboard updates from saved records. Resume feedback uses a local checklist with optional AI review.','Explore code','https://github.com/Anshuman118/campus-connect-/tree/fix/campus-connect-dashboard'],
['AKGEC Free Roam','JavaScript · WebGL','campus',campus,'An unofficial walkable 3D interpretation of my college campus. Start at the entrance, walk with WASD and use the campus map to jump between landmarks. Best experienced on a desktop with WebGL.','View on GitHub','https://github.com/Anshuman118/akgec-campus-roam'],
['Café ElleBee','QR menu · Design concept','menu','<img src="menu.png" alt="Café ElleBee concept">','A QR menu proposal for a café in Raj Nagar. The design shows how diners could discover dishes and prices from their table. The menu and prices are illustrative.','View concept PDF','menu.pdf'],
['Personal portfolio','HTML · CSS · JavaScript','portfolio','<strong>AV.</strong><img src="knot.webp" alt="">','This portfolio pairs a glass-inspired illustration with a canvas star field. Pointer motion, light and dark themes, and a responsive layout adapt the experience to the visitor.','View homepage','#home']]
const dialog=$('dialog')
projects.forEach(([name,tools,cls,visual,copy,cta,url],i)=>{
 const btn=document.createElement('button');btn.className='panel project'
 btn.innerHTML='<div class="preview '+cls+'">'+visual+'</div><h3>'+name+'<span>↗</span></h3><small>'+tools+'</small>'
 btn.onclick=()=>{
 $('#detail').innerHTML='<small>Project 0'+(i+1)+'</small><h3>'+name+'</h3><p>'+copy+'</p><a class="btn purple" href="'+url+'" '+(i===3?'':'target="_blank" rel="noopener"')+'>'+cta+' ↗</a>'
 $('#detail a').onclick=()=>dialog.close();dialog.showModal()
 }
 $('#work').append(btn)
})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.target!==e.currentTarget.firstChild){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
// Keep the profile link usable even if the public API is rate limited.
async function activity(){
 const data=await Promise.all(['','/repos?sort=pushed&per_page=6','/events/public?per_page=100'].map(async path=>{
 const r=await fetch('https://api.github.com/users/Anshuman118'+path);if(!r.ok)throw Error();return r.json()}))
 const [profile,repos,events]=data,box=$('#repos')
 box.textContent=profile.public_repos+' public repositories · '+[...new Set(repos.map(r=>r.language).filter(Boolean))].join(', ')
 box.append(document.createElement('br'))
 for(const repo of repos.slice(0,3)){const a=document.createElement('a');a.textContent=repo.name+' ↗';a.href=repo.html_url;box.append(a)}
 const graph=document.createElement('div');graph.textContent='Recent public activity · 14 days '
 for(let i=13;i>=0;i--){const date=new Date(Date.now()-86400000*i).toISOString().slice(0,10),count=events.filter(e=>e.created_at.startsWith(date)).length
 const dot=document.createElement('span');dot.textContent='■';dot.style.color=count?'var(--accent)':'var(--line)';dot.title=date+' · '+count+' events in latest 100';graph.append(dot)}
 box.append(graph)
}
activity().catch(()=>{})
$('#message').onsubmit=e=>{
 e.preventDefault()
 const form=new FormData(e.target),subject=form.get('subject'),body=form.get('details')+'\n\n'+form.get('person')+'\n'+form.get('email')
 $('#feedback').textContent='Send the draft in your email app. If it didn’t open, email tanshuman118@gmail.com directly.'
 location.href='mailto:tanshuman118@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
