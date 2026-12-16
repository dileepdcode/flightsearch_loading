class FlightLoader extends HTMLElement {
  constructor(){
    super()
    this.attachShadow({mode:'open'}).innerHTML=`
<style>
:host{display:block;height:100%;color:#092f60;font-family:system-ui,sans-serif}
.scene{position:relative;overflow:hidden;width:100%;height:100%;background:linear-gradient(#fff 9%,#f8fcff 32%,#edf7ff 61%,#fafdff 86%,white);user-select:none;container-type:size}
.play{touch-action:none;-webkit-touch-callout:none}
canvas,.play{position:absolute;inset:0;width:100%;height:100%}
button{border:0;background:none;color:inherit;cursor:pointer;font:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:3px solid #1462df;outline-offset:-4px}
header,.hud{position:absolute;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;pointer-events:none}
header{z-index:2;top:max(5%,env(safe-area-inset-top));width:min(92%,520px);display:flex;align-items:center;box-sizing:border-box;gap:13px;padding:10px 12px 10px 16px;text-align:left;background:#ffffffec;border:1px solid #dde4eb;border-radius:12px;box-shadow:0 3px 10px #273a5e06;color:#253549}
.route{font-size:clamp(14px,4cqw,16px);font-weight:650;white-space:normal}
.status{font-size:13px;color:#57718a;margin-top:4px}
i{display:inline-block;background:currentColor;width:4px;height:4px;border-radius:50%;margin-left:3px;animation:pulse 1.2s infinite alternate}
i+i{animation-delay:.25s}i+i+i{animation-delay:.5s}
@keyframes pulse{from{opacity:.18}to{opacity:1}}
.hud{bottom:12%;font-weight:600}
.pill{display:flex;gap:8px;align-items:center;justify-content:center;color:#175fbc;font-size:16px}
.score{font-size:13px;margin-top:10px;font-weight:500;color:#627990}
.jet{position:absolute;width:var(--w);left:0;top:0;pointer-events:none;will-change:transform}
.still i{animation:none}
@container (height < 540px){header{top:2%;padding:4px 10px}.status{margin-top:0;font-size:12px}.hud{bottom:3%}.pill{font-size:14px}.score{margin-top:2px;font-size:12px}}
</style>
<div class="scene">
<canvas aria-hidden="true"></canvas>
<svg class="jet" viewBox="0 0 400 180" aria-hidden="true">
<defs>
<linearGradient id="body" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".42" stop-color="#fcfdff"/><stop offset=".72" stop-color="#cedef4"/><stop offset="1" stop-color="#7897c6"/></linearGradient>
<linearGradient id="blue" x2=".3" y2="1"><stop stop-color="#399aff"/><stop offset=".5" stop-color="#1264ed"/><stop offset="1" stop-color="#073899"/></linearGradient>
<linearGradient id="wing" x2=".3" y2="1"><stop stop-color="#bccfe8"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#879fc3"/></linearGradient>
<radialGradient id="intake"><stop stop-color="#56667d"/><stop offset=".3" stop-color="#15243a"/><stop offset="1" stop-color="#354963"/></radialGradient>
</defs>
<path fill="url(#wing)" d="M218 84L282 29L295 25L265 85Z"/>
<path fill="url(#blue)" d="M280 31L282 14Q284 11 289 14L295 25Z"/>
<path fill="url(#blue)" d="M51 77L23 14Q21 8 29 8H48Q55 8 62 15L127 72Z"/>
<path fill="white" d="M44 27Q61 25 79 44Q60 34 48 36ZM50 40Q64 38 79 48L54 48Z"/>
<path fill="url(#body)" d="M24 79Q27 68 112 62L286 59Q331 58 353 79C405 100 391 128 324 132Q182 137 110 116Q14 89 24 79Z"/>
<path fill="url(#blue)" d="M28 82Q106 101 194 104Q326 110 383 101Q388 127 324 132Q182 137 110 116Q36 92 28 82"/>
<path fill="#55caff" d="M105 98Q283 117 383 101Q323 120 105 98"/>
<path fill="#163152" d="M311 73L323 72L326 85L313 84Q309 82 311 73M326 72L342 72L359 82Q346 87 330 85Z"/>
<path fill="url(#wing)" d="M91 87L14 75L3 64L9 63L21 68L102 76Q116 82 91 87"/>
<g fill="#193450">${Array.from({length:15},(_,i)=>'<rect x="'+(111+i*12)+'" y="'+(79-i*.23)+'" width="6.5" height="10" rx="3"/>').join('')}</g>
<rect x="291" y="71" width="12" height="27" rx="5" stroke="#a5b9d0" fill="none"/>
<path fill="#8199b9" d="M175 119L224 111L245 143H189Z"/>
<path fill="url(#body)" d="M160 129L226 120C251 117 253 166 229 169L164 163Q146 151 160 129"/>
<ellipse cx="229" cy="144" rx="17" ry="24" fill="url(#body)"/>
<ellipse cx="231" cy="144" rx="13" ry="19" fill="url(#intake)"/>
<ellipse cx="228" cy="144" rx="3" ry="5" fill="#a2b6d4"/>
<path fill="url(#wing)" d="M253 106Q249 118 211 124H57 142L36 136L175 103Q216 98 253 106"/>
<path fill="url(#blue)" d="M57 142L36 136L18 110Q28 107 35 116Z"/>
</svg>
<canvas class="near" aria-hidden="true"></canvas>
<header><svg width="22" height="22" viewBox="0 0 24 24" fill="#1667d8" style="transform:rotate(-30deg)"><path d="M22 12q0-1.5-3-1.5h-5L8 2H6l3 8.5H4L2 8H1l1 4-1 4h1l2-2.5h5L6 22h2l6-8.5h5q3 0 3-1.5"/></svg><div><div class="route"></div><div class="status" role="status">Searching for flights<i></i><i></i><i></i></div></div></header>
<button class="play" aria-label="Tap to climb or hold to stay above the clouds"></button>
<div class="hud"><div class="pill"><svg width="22" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><path d="M5 9a6 6 0 1 1 11-2M9 15V7a2 2 0 0 1 4 0v5q1-2 3 0 2-1 3 1 4-1 2 6l-2 3H10L4 15q-1-4 5 0Z"/></svg><span>Tap to climb · Hold to stay up</span></div><div class="score">Clouds cleared · 0</div></div>
</div>`
  }
  connectedCallback(){
    const $=s=>this.shadowRoot.querySelector(s)
    const city=(name,code,fallback)=>this.getAttribute(name)||this.getAttribute(code)||fallback
    $('.route').textContent=city('from-city','origin','Bengaluru')+' to '+city('to-city','destination','Melbourne')
    const near=$('.near').getContext('2d')
    const canvas=$('canvas'), ctx=canvas.getContext('2d'), scene=$('.scene'), jet=$('.jet')
    let w,h,size,x,base,travel,frame,last,elapsed=0,score=0,alt=0,speed=0,shake=0,flash=0
    let reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
    const clouds=[{p:1.05},{p:2.32}]
    const surface=(width,height)=>{
      let c=document.createElement('canvas')
      c.width=width;c.height=height
      return c.getContext('2d')
    }
    // Cache shaded cloud sprites. Only the sprite positions change during flight.
    function puff(seed){
      const g=surface(620,340)
      const rand=()=> (seed=seed*16807%2147483647)/2147483647
      // A single soft silhouette with warm highlights and a cool underside.
      const peak=18+rand()*32
      g.filter='blur(7px)'
      g.beginPath()
      g.moveTo(75,277)
      g.bezierCurveTo(23,253,53,169,127,166)
      g.bezierCurveTo(141,111,180,87,232,102)
      g.bezierCurveTo(182,peak-50,421,peak-35,444,117)
      g.bezierCurveTo(564,84,613,266,481,267)
      g.bezierCurveTo(452,306,392,315,354,295)
      g.bezierCurveTo(281,342,201,294,186,283)
      g.quadraticCurveTo(132,309,75,277)
      const shade=g.createLinearGradient(215,55,342,314)
      shade.addColorStop(0,'#fffaf4');shade.addColorStop(.52,'#edf3ff');shade.addColorStop(1,'#a4c5ef')
      g.fillStyle=shade;g.fill()
      g.globalCompositeOperation='source-atop'
      for(const [x,y,r] of [[338,peak+90,136],[465,187,87],[235,205,116],[369,213,78],[120,240,82]]){
        const fill=g.createRadialGradient(x-r*.29,y-r*.46,0,x,y,r)
        fill.addColorStop(0,'#fffdf8');fill.addColorStop(.33,'#ffffffba')
        fill.addColorStop(.77,'#adcbef40');fill.addColorStop(1,'#adcbee00')
        g.fillStyle=fill;g.fillRect(x-r,y-r,2*r,2*r)
      }
      return g.canvas
    }
    const sprites=[puff(1),puff(351),puff(13521)]
    function resize(){
      w=scene.clientWidth;h=scene.clientHeight
      if(!w||!h)return
      const d=Math.min(devicePixelRatio,2)
      canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
      near.canvas.width=canvas.width;near.canvas.height=canvas.height;near.scale(d,d)
      size=Math.min(w*.58,h*.40,380)
      jet.style.setProperty('--w',size+'px')
      base=h*.55;travel=h*(h<500?.18:.22)
      draw(0)
    }
    let pointer=null,space=false
    function draw(dt){
      if(!w||!h)return
      elapsed+=dt
      // Damped return to cruise. A tap sets an upward velocity with a soft ceiling.
      const held=pointer!==null||space
      speed+=(held ? 36*(1-alt)-12*speed : -6*alt-2.7*speed)*dt
      alt+=speed*dt
      if(alt>1){alt=1;speed=0}
      if(alt<0){alt=0;speed=0}
      shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt)
      if(!shake)delete scene.dataset.turbulence
      const t=elapsed
      x=w*.48+size*(.032*Math.sin(t*.75-.85)+.022*alt)
      const y=base-alt*travel+size*(.016*Math.sin(t*1.26))
      ctx.clearRect(0,0,w,h)
      near.clearRect(0,0,w,h)
      // Distant clouds slide behind the jet at different depths.
      for(let i=0;i<3;i++){
        const k=size*[.52,.68,.34][i]
        const p=(t*[.103,.127,.076][i]+[.41,.85,.04][i])%1
        ctx.globalAlpha=[.76,.64,.42][i]*Math.min(1,p*7,(1-p)*7)
        ctx.drawImage(sprites[i],w-p*(w+k),base+size*([-.37,-.04,-.28][i]+.05*Math.sin(.5*t+i)),k,k*.56)
      }
      ctx.globalAlpha=1
      const impact=1-shake/.62
      const bump=shake ? Math.sin(impact*2*Math.PI)*Math.sin(impact*Math.PI) : 0
      const cy=y+size*.028*bump
      const angle=3+.52*Math.cos(t*1.26)-Math.min(9,speed*2.4)+1.7*bump
      jet.style.transform='translate('+(x-size/2)+'px,'+(cy-size*.225)+'px) rotate('+angle+'deg)'
      // Straight airflow stays within the height of the fuselage.
      for(let i=0;i<3;i++){
        const phase=(t*.37+i/3+.11)%1
        const left=x+size*(.65-1.74*phase),len=size*[.44,.37,.51][i]
        const lineY=cy+size*[-.036,.039,.005][i]
        const grad=near.createLinearGradient(left,0,left+len,0)
        grad.addColorStop(0,'#79acd900');grad.addColorStop(.38,'#76a9d6')
        grad.addColorStop(.68,'#afd6ef');grad.addColorStop(1,'#94c8ed00')
        near.globalAlpha=.57*Math.min(1,phase*4,(1-phase)*4)
        near.strokeStyle=grad;near.lineWidth=Math.max(1.5,size*.0068)
        near.beginPath()
        near.moveTo(left,lineY)
        near.lineTo(left+len,lineY)
        near.stroke()
      }
      near.globalAlpha=1
      for(let c of clouds){
        c.p-=dt*.24
        if(c.p<-.34){c.p+=2.54;c.hit=c.done=false}
        const cx=c.p*w, cw=size*.60, top=base-size*.062
        // Approximate the cloud's rounded crown against the fuselage.
        const dx=Math.max(0,Math.abs(cx-x)-size*.33)
        if(!c.done&&!c.hit&&dx<cw*.41&&y+size*.08>top+cw*.2*(dx/(cw*.41))**2){
          c.hit=true;shake=.62;scene.dataset.turbulence="true"
        }
        if(!c.done&&cx<x-size*.33-cw*.41){
          c.done=true
          if(!c.hit){score++;flash=.7;$('.score').textContent='Clouds cleared · '+score}
        }
        near.globalAlpha=.94
        near.drawImage(sprites[0],cx-cw/2,top,cw,cw*.55)
        near.globalAlpha=1
      }
      if(flash>0){
        ctx.globalAlpha=Math.min(1,flash*4);ctx.fillStyle='#1257b8';ctx.font='bold 21px system-ui'
        ctx.fillText('+1',x+size*.36,y-size*.21-(.7-flash)*34);ctx.globalAlpha=1
      }
    }
    const loop=t=>{
      draw(Math.min(.035,(t-(last||t))/1000));last=t
      frame=requestAnimationFrame(loop)
    }
    const sync=()=>{
      cancelAnimationFrame(frame);last=0
      scene.classList.toggle('still',reduceMotion)
      if(!reduceMotion)frame=requestAnimationFrame(loop)
    }
    const play=$('.play')
    const release=()=>{pointer=null;space=false}
    const climb=()=>{if(reduceMotion){reduceMotion=false;sync()}speed=3.95}
    play.onpointerdown=e=>{
      if(e.button!==0||pointer!==null)return
      pointer=e.pointerId
      play.setPointerCapture(pointer)
      climb()
    }
    play.onpointerup=play.onpointercancel=play.onlostpointercapture=e=>{
      if(e.pointerId===pointer)pointer=null
    }
    play.oncontextment=e=>e.preventDefault()
    play.onclick=e=>{if(e.detail===0)climb()}
    const key=e=>{
      if(e.code!=='Space'||e.defaultPrevented)return
      if(e.composedPath()[0]!==play&&!(this.hasAttribute('keyboard')&&e.target===document.body))return
      e.preventDefault()
      if(!e.repeat){space=true;climb()}
    }
    const up=e=>{if(e.code==='Space'&&space){space=false;e.preventDefault()}}
    const events=new AbortController()
    const options={signal:events.signal}
    window.addEventListener('keydown',key,options)
    window.addEventListener('keyup',up,options)
    window.addEventListener('blur',release,options)
    document.addEventListener('visibilitychange',release,options)
    const observer=new ResizeObserver(resize)
    observer.observe(scene);resize();sync()
    this.cleanup=()=>{observer.disconnect();cancelAnimationFrame(frame);events.abort()}
  }
  disconnectedCallback(){this.cleanup?.()}
}
customElements.define('flight-loader',FlightLoader)
