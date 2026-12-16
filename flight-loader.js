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
<path fill="url(#wing)" d="M253 106Q249 118 211 124L57 142L36 136L175 103Q216 98 253 106"/>
<path fill="url(#blue)" d="M57 142L36 136L18 110Q28 107 35 116Z"/>
</svg>
<canvas class="near" aria-hidden="true"></canvas>
<header><svg width="22" height="22" viewBox="0 0 24 24" fill="#1667d8" style="transform:rotate(-30deg)"><path d="M22 12q0-1.5-3-1.5h-5L8 2H6l3 8.5H4L2 8H1l1 4-1 4h1l2-2.5h5L6 22h2l6-8.5h5q3 0 3-1.5"/></svg><div><div class="route"></div><div class="status" role="status">Searching for flights<i></i><i></i><i></i></div></div></header>
<button class="play" aria-label="Tap to climb or hold to stay above the clouds"></button>
<div class="hud"><div class="pill"><svg width="22" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><path d="M5 9a6 6 0 1 1 11-2M9 15V7a2 2 0 0 1 4 0v8a2 2 0 0 1-4 0"/><path d="M12 3v2"/></svg><span>Tap to fly</span></div><div class="score">Keep the plane above the clouds</div></div>
</div>`
    this.onPointerDown=()=>{this.classList.add('active')}
    this.onPointerUp=()=>{this.classList.remove('active')}
  }
  connectedCallback(){
    const root=this.shadowRoot
    const route=root.querySelector('.route')
    const origin=this.getAttribute('origin')||'BLR'
    const destination=this.getAttribute('destination')||'MEL'
    const from=this.getAttribute('from-city')||'Bengaluru'
    const to=this.getAttribute('to-city')||'Melbourne'
    route.textContent=`${origin} · ${from}  →  ${destination} · ${to}`
    const button=root.querySelector('.play')
    button.addEventListener('pointerdown',this.onPointerDown)
    window.addEventListener('pointerup',this.onPointerUp)
  }
  disconnectedCallback(){
    this.shadowRoot.querySelector('.play').removeEventListener('pointerdown',this.onPointerDown)
    window.removeEventListener('pointerup',this.onPointerUp)
  }
}
customElements.define('flight-loader',FlightLoader);
