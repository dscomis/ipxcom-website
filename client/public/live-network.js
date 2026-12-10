

(function(){
const TECH = {
  vsat:{name:'VSAT',  std:'Ku/Ka-band GEO',        c:'#00cbea', unit:'Mbps', base:186, lo:140, hi:240, dp:1, lat:598, lj:12, lu:'ms'},
  fiber:{name:'Fiber',std:'DWDM 100G backbone',    c:'#2ce2d6', unit:'Gbps', base:38.4,lo:30,  hi:52,  dp:1, lat:4.2, lj:.6, lu:'ms'},
  lte:{name:'Private LTE',std:'CBRS / licensed',   c:'#ff4fa3', unit:'Mbps', base:284, lo:220, hi:340, dp:0, lat:28,  lj:4,  lu:'ms'},
  g5:{name:'Private 5G',std:'Sub-6 GHz standalone',c:'#a78bfa', unit:'Gbps', base:1.62,lo:1.2, hi:2.1, dp:2, lat:9,   lj:2,  lu:'ms'},
  wifi:{name:'802.11ax',std:'Wi-Fi 6 / 6E',        c:'#4ade80', unit:'Mbps', base:712, lo:560, hi:880, dp:0, lat:4,   lj:1,  lu:'ms'},
  iot:{name:'IoT / SCADA',std:'Modbus · DNP3 · MQTT',c:'#f5d547',unit:'msg/s',base:1240,lo:980,hi:1500,dp:0, lat:null}
};
Object.assign(TECH, {
  security:{name:'IP Cameras',std:'Security video · VMS / NVR',c:'#ffb454',unit:'Mbps',base:64,lo:48,hi:96,dp:1,lat:18,lj:3,lu:'ms',layer:'application',detail:'PoE cameras · segregated video traffic'},
  drone:{name:'Drones',std:'Asset inspection · aerial video',c:'#78b8ff',unit:'Mbps',base:18,lo:12,hi:24,dp:1,lat:42,lj:6,lu:'ms',layer:'application',detail:'Port & oilfield UAVs · private radio uplink'}
});
TECH.radio={name:'Motorola Radio',std:'Field voice · repeater / IP gateway',c:'#d7def5',unit:'radios',base:12,lo:10,hi:16,dp:0,lat:null,layer:'application',detail:'PTT voice · illustrative active radios'};
TECH.starlink={name:'LEO - Starlink',std:'Low Earth orbit · broadband',c:'#77ead6',unit:'access',base:1,lo:1,hi:1,dp:0,lat:null,layer:'application',detail:'Illustrative LEO access option'};
TECH.manpower={name:'Global Manpower',std:'Field engineering · installation · local support',c:'#00cbea',unit:'countries',base:100,lo:100,hi:100,dp:0,lat:null,layer:'delivery',static:true,display:'100+',detail:'The first deliverable supporting all nine recovery capabilities'};
TECH.security.name='IP Camera Security';
const SOLUTIONS={"manpower": {"name": "IPXCOM Global Manpower", "c": "#00cbea", "summary": "Local technicians, field engineering and coordinated specialist delivery.", "outcome": "People turn every recovery plan into field action.", "detail": "Installation, commissioning, maintenance and response combine local personnel, IPXCOM integration, OEMs and qualified EPC/mechanical partners.", "qualification": "The first deliverable supporting all nine recovery capabilities."}, "scada": {"name": "Rapid SCADA Recovery", "c": "#69e4c7", "summary": "Restore visibility at wells, pumps, tanks and remote facilities.", "outcome": "Reconnect instrumentation. Restore operational awareness.", "detail": "Retain usable PLCs and instrumentation where practical. Monitor pressure, flow, tank level, temperature, pump/valve status, power and alarms.", "qualification": "Controls and hazardous-area requirements are engineered for each site; this is not a replacement claim for an entire refinery DCS."}, "comms": {"name": "Protected Communications", "c": "#00cbea", "summary": "Armored underground fiber, protected conduit and independent backup paths.", "outcome": "Keep critical sites connected when a link fails.", "detail": "Combine protected fiber and redundant routing with private LTE/5G, microwave, VSAT, Wi-Fi, LoRaWAN and compatible Motorola field-radio/dispatch networks as appropriate.", "qualification": "Coverage, path independence, gateway compatibility, capacity, spectrum licensing and power are confirmed during site engineering."}, "security": {"name": "Camera & Perimeter Security", "c": "#ffb454", "summary": "Visible-light, thermal and low-light cameras with perimeter sensors.", "outcome": "Direct operators to the camera or site that needs attention.", "detail": "Protect wellpads, pipelines, substations, refineries and terminals. Video analytics can flag predefined intrusion, smoke, fire or equipment-change events for review.", "qualification": "Human operators retain responsibility for consequential security decisions; access, retention and video capacity require design."}, "drone": {"name": "Drone Inspection & Assessment", "c": "#78b8ff", "summary": "Aerial inspection with RGB, thermal, LiDAR or qualified gas sensing.", "outcome": "Inspect → detect → geolocate → prioritize → repair → verify.", "detail": "Assess pipeline corridors, tank farms, flare stacks, power lines, roofs and remote production assets. Repeatable missions and docking can support planned inspection programs.", "qualification": "Payload suitability, local flight authorization, safe procedures and qualified operators must be confirmed."}, "ai": {"name": "AI Operational Intelligence", "c": "#b9a0ff", "summary": "Correlate SCADA, video, drones, sensors, power and maintenance events.", "outcome": "Earlier human awareness. Faster, better-informed repair decisions.", "detail": "Bring separate signals into an operational view: for example, pressure/flow anomalies with a camera event, or power loss with communications failure. Route findings to human review and work-order coordination.", "qualification": "AI assists awareness and prioritization; it does not autonomously control safety-critical equipment."}, "iot": {"name": "IoT Field Sensors", "c": "#f5d547", "summary": "Pressure, flow, acoustic, methane and integrity-monitoring inputs.", "outcome": "Find leaks sooner. Reduce loss. Verify repairs.", "detail": "Combine field sensors, justified fiber-based monitoring, drone/thermal inspection, corrosion surveys, ultrasonic testing, in-line inspection data and GIS.", "qualification": "Sensor selection and interpretation are project-specific and use qualified integrity specialists where required."}, "pipeline": {"name": "Pipeline Repair & Rehabilitation", "c": "#ff926b", "summary": "Turn detected problems into qualified physical repair and verification.", "outcome": "Isolate. Repair. Test. Return the asset to service.", "detail": "Qualified pipeline, welding, integrity and EPC specialists handle isolation, pipe/valve replacement, corrosion remediation, coatings, testing and pump/compressor rehabilitation. IPXCOM can coordinate monitoring, integration, records, work orders and verification.", "qualification": "Licensed mechanical and integrity specialists retain responsibility for engineering judgments and physical repairs."}, "buildings": {"name": "Spartan Rapid-Build Facilities", "c": "#99d8ff", "summary": "Modular control rooms, NOCs, shelters, field offices and maintenance facilities.", "outcome": "Establish a working operating base for the recovery team.", "detail": "Spartan rapid-build / SIP facilities can integrate communications, security, SCADA workstations, battery systems, solar and backup generation from the outset.", "qualification": "Pre-engineered components, site conditions, structural requirements and local approvals are confirmed for each project."}, "power": {"name": "Resilient Power", "c": "#addd72", "summary": "IPXCOM Partners solar + batteries, existing generation and staged backup options.", "outcome": "Keep critical loads powered without assuming new turbine availability.", "detail": "Prioritize critical loads, service usable on-site generation, and integrate appropriately sized IPXCOM Partners solar/storage where suitable. Evaluate gas-to-power and other backup options only after confirming equipment availability and project lead times. New gas turbines are not assumed to be readily procurable or included in a rapid-deployment promise.", "qualification": "Equipment, delivery schedules, gas conditioning, protection and electrical integration require vendor confirmation and qualified specialists. Solar is not presented as a substitute for every production-scale generating source."}};
const SOLUTION_KEYS=["manpower", "scada", "comms", "security", "drone", "ai", "iot", "pipeline", "buildings", "power"];
const SERVICE_TAGS={"vsat": ["comms"], "fiber": ["comms", "buildings", "ai"], "lte": ["comms"], "g5": ["comms"], "wifi": ["comms"], "radio": ["comms"], "starlink": ["comms"], "iot": ["scada", "iot", "ai", "pipeline"], "security": ["security", "ai"], "drone": ["drone", "ai"], "manpower": ["manpower"], "scada": ["scada", "power"], "pipeline": ["pipeline", "ai"], "buildings": ["buildings", "power"], "power": ["power"], "ai": ["ai"], "comms": ["comms"]};
const SERVICE_FOR_TECH={"vsat": "comms", "fiber": "comms", "lte": "comms", "g5": "comms", "wifi": "comms", "radio": "comms", "starlink": "comms", "iot": "iot", "security": "security", "drone": "drone", "manpower": "manpower", "scada": "scada", "pipeline": "pipeline", "buildings": "buildings", "power": "power", "ai": "ai", "comms": "comms"};
function tagsFor(value){const tags=new Set(value.split(" "));for(const key of Array.from(tags))for(const service of SERVICE_TAGS[key]||[])tags.add(service);tags.add("manpower");return Array.from(tags).join(" ");}
const C = k => TECH[k]?.c || SOLUTIONS[k]?.c || '#00cbea';
const root = document.getElementById('ipxcom-live-network');
if (!root || root.dataset.initialized === 'true') return;
root.dataset.initialized = 'true';
const $ = id => root.querySelector('#ipxnet-' + id);
const svg = $('scene');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
// Data packets keep moving even when the system asks for reduced motion (owner's choice, Dec 6).
let reduce = false;
let visible = true;
const visibilityObserver = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
visibilityObserver.observe(root);

/* ---------- stars ---------- */
let s='';
for(let i=0;i<90;i++){
  const x=Math.random()*1600, y=Math.random()*420, r=Math.random()*1.1+.2;
  s+=`<circle class="star" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" style="animation-delay:${(Math.random()*4).toFixed(2)}s;opacity:${(.3+Math.random()*.6).toFixed(2)}"/>`;
}
$('L-stars').innerHTML=s;

/* ---------- coverage rings ---------- */
function rings(cx,cy,r,tech,n=3){
  let h=`<g data-tech="${tech}">`;
  for(let i=0;i<n;i++) h+=`<circle class="ring" cx="${cx}" cy="${cy}" r="${r}" stroke="${C(tech)}" style="animation-delay:${(i*3.6/n).toFixed(2)}s"/>`;
  return h+'</g>';
}
$('L-rings').innerHTML = rings(500,440,150,'g5') + rings(1130,425,260,'lte') + rings(1380,540,110,'wifi');

/* ---------- links ---------- */
const LINKS = {
  'vsat-hub':  {tech:'vsat security drone radio', d:'M212,500 L640,98', beam:1},
  'vsat-rem':  {tech:'vsat security drone radio', d:'M640,98 L988,544', beam:1},
  'fiber':     {tech:'fiber security drone radio',d:'M175,600 L175,642 C300,662 400,662 500,646 C600,632 680,660 760,646 L760,585', glow:1},
  'fiber-5g':  {tech:'fiber security drone',d:'M500,646 L500,588', glow:1},
  '5g-cam':    {tech:'g5 security',   d:'M500,444 Q455,470 434,536'},
  '5g-agv':    {tech:'g5 iot',d:'M500,444 Q610,480 650,572'},
  '5g-drone':  {tech:'g5 drone',   d:'M500,444 Q555,440 594,466'},
  'lte-pump':  {tech:'lte iot',  d:'M1130,428 Q1205,465 1222,553'},
  'lte-sa':    {tech:'lte iot',d:'M1130,428 Q1088,500 1078,596'},
  'lte-sb':    {tech:'lte iot',d:'M1130,428 Q1262,468 1290,599'},
  'wifi-w1':   {tech:'wifi', d:'M1380,540 Q1332,538 1308,566'},
  'wifi-w2':   {tech:'wifi', d:'M1380,540 Q1440,532 1455,566'},
  'wifi-sc':   {tech:'wifi iot',d:'M1380,540 Q1462,524 1475,601'},
};
Object.assign(LINKS, {
  'wifi-camera':{tech:'wifi security',d:'M1380,540 Q1350,493 1324,512'},
  'lte-drone':{tech:'lte drone',d:'M1130,428 Q1150,366 1190,350'}
});
// Count the displayed transport paths plus the two local LAN connections.
Object.assign(LINKS,{
  'radio-field':{tech:'radio',d:'M1490,426 Q1540,491 1552,580'},
  'radio-crew':{tech:'radio',d:'M1490,426 Q1430,487 1455,576'},
  'radio-gateway':{tech:'radio',d:'M1490,426 L1490,580 L1504,580'},
  'radio-ip':{tech:'radio',d:'M1504,580 Q1435,626 1380,588'}
});
Object.assign(LINKS,{
  'power-ops':{tech:'power buildings',d:'M425,836 L530,836 L590,813'},
  'power-field':{tech:'power',d:'M285,794 L285,724 L1008,724 L1008,587'},
  'ops-core':{tech:'buildings comms',d:'M670,785 L670,737 L760,737 L760,585'},
  'ai-data':{tech:'ai iot',d:'M1290,604 L1290,727 L1360,727 L1360,794'},
  'work-order':{tech:'ai pipeline',d:'M1285,838 L1150,838'},
  'repair-verify':{tech:'pipeline iot',d:'M1050,810 L1050,745 L1078,745 L1078,602'}
});
const linkCount=Object.keys(LINKS).length+2;
$('h-links').textContent=String(SOLUTION_KEYS.length);
for(const L of Object.values(LINKS)) L.tech += ' manpower';
let lh='';
// site LAN (no tech highlight)
lh+=`<path class="lan" d="M1044,582 Q1090,598 1120,590"/><path class="lan" d="M1140,592 Q1240,606 1330,593"/>`;
for(const [id,L] of Object.entries(LINKS)){
  const main=L.tech.split(' ')[0], col=C(main);
  lh+=`<g data-tech="${L.tech}">`;
  if(L.beam) lh+=`<path class="beam" d="${L.d}" stroke="${col}"/>`;
  lh+=`<path id="ipxnet-p-${id}" class="link" d="${L.d}" stroke="${col}" ${L.glow?'filter="url(#ipxnet-glow)" style="opacity:.8;stroke-width:2.2"':''}/>`;
  lh+=`<path class="flow" d="${L.d}" stroke="${col}" style="animation-duration:${L.beam?2.2:1.1}s"/>`;
  lh+='</g>';
}
$('L-links').innerHTML=lh;
/* ---------- LEO broadband access ---------- */
// A complementary low-orbit option; GEO VSAT and all existing terrestrial paths remain intact.
$('L-links').insertAdjacentHTML('beforeend', `
  <g data-tech="starlink comms manpower" aria-label="LEO Starlink access links">
    <path class="leo-orbit" d="M970,286 Q1135,196 1300,286" stroke="${C('starlink')}"/>
    <path class="leo-link" d="M1028,262 L1048,560" stroke="${C('starlink')}"/>
    <path class="leo-link" d="M1248,270 L1428,560" stroke="${C('starlink')}"/>
  </g>`);

/* ---------- nodes ---------- */
function sat(x,y,tech,led){
  return `<g transform="translate(${x},${y})" data-tech="${tech}"><g class="bob">
    <rect class="panel" x="-64" y="-8" width="44" height="16"/><line class="thin" x1="-49" y1="-8" x2="-49" y2="8"/><line class="thin" x1="-35" y1="-8" x2="-35" y2="8"/>
    <rect class="panel" x="20" y="-8" width="44" height="16"/><line class="thin" x1="35" y1="-8" x2="35" y2="8"/><line class="thin" x1="49" y1="-8" x2="49" y2="8"/>
    <line class="ic" x1="-20" y1="0" x2="-12" y2="0"/><line class="ic" x1="12" y1="0" x2="20" y2="0"/>
    <rect class="body" x="-12" y="-12" width="24" height="24" rx="2"/>
    <path class="ic" d="M-9,13 Q0,22 9,13"/><circle class="led" cx="0" cy="-2" r="2.6" fill="${led}"/>
  </g></g>`;
}
function leoSat(x,y,rotation=0){
  return `<g transform="translate(${x},${y}) rotate(${rotation})" data-tech="starlink comms"><g class="hover"><rect class="panel" x="-40" y="-6" width="24" height="12"/><rect class="panel" x="16" y="-6" width="24" height="12"/><rect class="body" x="-16" y="-9" width="32" height="18" rx="2"/><line class="ic" x1="-5" y1="9" x2="-5" y2="15"/><circle class="led" cx="5" cy="0" r="2.2" fill="${C('starlink')}"/></g></g>`;
}
function starlinkTerminal(x,y,rotation=0){
  return `<g transform="translate(${x},${y}) rotate(${rotation})" data-tech="starlink comms"><path class="body" d="M-19,-5 L19,-10 L22,5 L-16,10 Z" fill="#12333a" stroke="${C('starlink')}"/><line class="thin" x1="-12" y1="4" x2="-12" y2="17"/><line class="thin" x1="12" y1="0" x2="12" y2="14"/><path class="ic" d="M-12,17 H12"/><circle class="led" cx="0" cy="0" r="1.7" fill="${C('starlink')}"/></g>`;
}

function tower(x,b,t){
  let h=`<path class="ic" d="M${x-16},${b} L${x-3},${t} L${x+3},${t} L${x+16},${b}"/>`;
  const n=6, pts=[];
  for(let i=0;i<=n;i++) pts.push([b-(b-t)*i/n, 3+13*(1-i/n)]);
  for(let i=0;i<n;i++){const [y1,w1]=pts[i],[y2,w2]=pts[i+1];
    h+=`<line class="ic thin" x1="${x-w1}" y1="${y1}" x2="${x+w2}" y2="${y2}"/><line class="ic thin" x1="${x+w1}" y1="${y1}" x2="${x-w2}" y2="${y2}"/>`;}
  h+=`<rect class="body" x="${x-10}" y="${t-12}" width="5" height="16"/><rect class="body" x="${x+5}" y="${t-12}" width="5" height="16"/>
      <line class="ic" x1="${x}" y1="${t}" x2="${x}" y2="${t-22}"/><circle class="led" cx="${x}" cy="${t-24}" r="2.2" fill="#ff4d4d"/>`;
  return h;
}
function person(x,base,acc){
  return `<circle class="body" cx="${x}" cy="${base-24}" r="4"/><path class="ic" d="M${x},${base-19} L${x},${base-8} M${x},${base-8} L${x-4},${base} M${x},${base-8} L${x+4},${base} M${x},${base-16} L${x+6},${base-12}"/>`
   + (acc?`<rect x="${x+5}" y="${base-16}" width="6" height="8" fill="${acc}" opacity=".85"/>`:'');
}
let leds='';
for(let r=0;r<4;r++) for(let c=0;c<8;c++) leds+=`<rect class="led" x="${708+c*14}" y="${532+r*12}" width="3" height="2" fill="${Math.random()<.8?'#22e3d6':'#ffb020'}" style="animation-delay:${(Math.random()*1.3).toFixed(2)}s;animation-duration:${(0.8+Math.random()*1.6).toFixed(2)}s"/>`;

$('L-nodes').innerHTML = `
  ${sat(640,84,'vsat security drone radio',C('vsat'))}
  ${leoSat(1028,262,-12)}${leoSat(1248,270,11)}
  

  <!-- NOC / teleport -->
  <g data-tech="vsat fiber security drone radio">
    <rect class="body" x="110" y="532" width="130" height="68"/>
    <rect x="114" y="538" width="122" height="56" fill="url(#ipxnet-win)"/>
    <rect class="body" x="160" y="582" width="20" height="18"/>
    <line class="ic" x1="210" y1="532" x2="210" y2="512"/>
    <g transform="translate(210,508) rotate(47)"><path class="body" d="M-24,0 Q0,17 24,0 Z"/><line class="ic" x1="0" y1="5" x2="0" y2="-16"/><circle cx="0" cy="-17" r="2.2" fill="${C('vsat')}"/></g>
    <line class="ic" x1="128" y1="532" x2="128" y2="514"/><circle class="led" cx="128" cy="512" r="2" fill="#ff4d4d"/>
  </g>

  <!-- 5G industrial site -->
  <g data-tech="g5 security drone">${tower(500,588,448)}</g>
  <g data-tech="g5 iot">
    <path class="body" d="M520,588 L520,560 L540,548 L540,560 L560,548 L560,560 L580,548 L580,560 L600,548 L600,560 L620,548 L620,588 Z"/>
    <rect x="524" y="566" width="92" height="18" fill="url(#ipxnet-win)"/>
    
    <rect class="body" x="636" y="574" width="30" height="10" rx="2"/><circle class="body" cx="642" cy="586" r="3"/><circle class="body" cx="660" cy="586" r="3"/><circle class="led" cx="651" cy="572" r="1.8" fill="${C('iot')}"/>
    
  </g>

  <!-- data center / video management -->
  <g data-tech="fiber security drone radio">
    <rect class="body" x="700" y="518" width="120" height="67"/>
    <rect class="body" x="712" y="508" width="22" height="10"/><rect class="body" x="742" y="508" width="22" height="10"/><rect class="body" x="772" y="508" width="22" height="10"/>
    ${leds}
  </g>

  <!-- remote VSAT application backhaul -->
  <g data-tech="vsat security drone radio power">
    <line class="ic" x1="990" y1="587" x2="990" y2="556"/><path class="ic" d="M980,587 L990,570 L1000,587"/>
    <g transform="translate(990,552) rotate(-38)"><path class="body" d="M-20,0 Q0,14 20,0 Z"/><line class="ic" x1="0" y1="4" x2="0" y2="-14"/><circle cx="0" cy="-15" r="2" fill="${C('vsat')}"/></g>
    <rect class="body" x="1008" y="566" width="36" height="21"/><circle class="led" cx="1036" cy="572" r="1.8" fill="${C('vsat')}"/>
  </g>

  <!-- private LTE -->
  <g data-tech="lte drone">${tower(1130,591,432)}</g>

  <!-- complementary LEO terminals; GEO VSAT remains the existing backhaul -->
  ${starlinkTerminal(1048,568,-8)}${starlinkTerminal(1428,568,8)}

  <!-- wellpad / IoT -->
  <g data-tech="iot lte">
    <path class="ic" d="M1218,593 L1235,560 L1252,593"/><rect class="body" x="1250" y="580" width="16" height="13"/>
    <g class="rock"><path class="ic" d="M1200,557 L1268,563"/><path class="body" d="M1200,550 Q1192,557 1200,566 L1205,566 L1205,550 Z"/><line class="ic" x1="1203" y1="566" x2="1203" y2="593"/></g>
    <circle cx="1235" cy="560" r="2.6" fill="#8fb0d4"/>
  </g>
  <g data-tech="iot">
    ${[[1078,602],[1290,606],[1475,608]].map(([x,y],i)=>`<path d="M${x},${y-6} L${x+6},${y} L${x},${y+6} L${x-6},${y} Z" fill="#0c1829" stroke="${C('iot')}" stroke-width="1.3"/><circle class="led" cx="${x}" cy="${y}" r="1.6" fill="${C('iot')}" style="animation-delay:${i*.4}s"/>`).join('')}
  </g>

  <!-- crew camp Wi-Fi and security camera access -->
  <g data-tech="wifi security radio">
    <rect class="body" x="1330" y="556" width="100" height="42"/><rect x="1334" y="562" width="92" height="20" fill="url(#ipxnet-win)"/><rect class="body" x="1392" y="584" width="12" height="14"/>
    <line class="ic" x1="1380" y1="556" x2="1380" y2="545"/><circle cx="1380" cy="541" r="3.4" fill="${C('wifi')}"/>
    ${person(1305,598,C('wifi'))}${person(1455,598,C('wifi'))}
  </g>

  
`;

/* ---------- security cameras and UAVs ---------- */
function uav(x,y,tech,radio){
  return `<g data-tech="${radio} ${tech}" transform="translate(${x},${y})"><g class="hover">
    <path class="ic" d="M-19,-9 L19,9 M19,-9 L-19,9"/>
    <circle class="ic" cx="-19" cy="-9" r="8"/><circle class="ic" cx="19" cy="-9" r="8"/>
    <circle class="ic" cx="-19" cy="9" r="8"/><circle class="ic" cx="19" cy="9" r="8"/>
    <rect class="body" x="-7" y="-6" width="14" height="12" rx="2"/>
    <path class="ic" d="M-6,6 L-9,15 M6,6 L9,15"/><circle cx="0" cy="10" r="3" fill="${C(tech)}"/>
    <circle class="led" cx="0" cy="-2" r="2" fill="${C(tech)}"/>
  </g></g>`;
}
$('L-nodes').insertAdjacentHTML('beforeend', `
  <g data-tech="g5 security">
    <line class="ic" x1="434" y1="588" x2="434" y2="546"/>
    <rect class="body" x="424" y="534" width="22" height="12" rx="1"/>
    <path class="ic" d="M424,535 L420,533 L420,547 L424,545"/>
    <circle cx="447" cy="540" r="2.5" fill="${C('security')}"/>
    <path d="M449,540 L471,529 L471,551 Z" fill="${C('security')}" opacity=".07"/>
  </g>
  ${uav(595,468,'drone','g5')}
  <g data-tech="wifi security radio">
    <line class="ic" x1="1310" y1="592" x2="1310" y2="510"/>
    <path class="ic" d="M1310,518 L1318,518 L1318,512"/>
    <rect class="body" x="1316" y="506" width="17" height="12" rx="2"/>
    <circle cx="1333" cy="512" r="2.6" fill="${C('security')}"/>
    <path d="M1336,512 L1361,496 L1361,528 Z" fill="${C('security')}" opacity=".08"/>
    <circle class="led" cx="1320" cy="511" r="1.4" fill="${C('security')}"/>
  </g>
  ${uav(1190,350,'drone','lte')}
`);
$('L-labels').insertAdjacentHTML('beforeend', `
  <g data-tech="g5 security"><text class="lbl-s" x="425" y="519" text-anchor="middle" style="fill:${C('security')}">IP CAMERA</text></g>
  <g data-tech="g5 drone"><text class="lbl-s" x="595" y="435" text-anchor="middle" style="fill:${C('drone')}">PORT UAV</text></g>
  <g data-tech="wifi security radio"><text class="lbl-t" x="1323" y="482" text-anchor="middle" style="fill:${C('security')};font-size:11px">04 · IP SECURITY</text><text class="lbl-s" x="1323" y="495" text-anchor="middle">PERIMETER CAMERA</text></g>
  <g data-tech="lte drone"><text class="lbl-t" x="1190" y="305" text-anchor="middle" style="fill:${C('drone')};font-size:11px">05 · INSPECTION DRONE</text><text class="lbl-s" x="1190" y="318" text-anchor="middle">LIVE VIDEO · PRIVATE LTE</text></g>
`);

/* ---------- Motorola field voice / IP gateway ---------- */
$('L-rings').insertAdjacentHTML('beforeend', rings(1490,426,110,'radio',2));
$('L-nodes').insertAdjacentHTML('beforeend', `
  <g data-tech="radio">${tower(1490,591,430)}
    <path class="ic" d="M1477,418 Q1466,426 1477,434 M1503,418 Q1514,426 1503,434" style="stroke:${C('radio')}"/>
    ${person(1550,605,C('radio'))}
    <rect class="body" x="1551" y="574" width="8" height="13" rx="1"/><line class="ic" x1="1555" y1="574" x2="1555" y2="569"/>
    <rect x="1553" y="577" width="4" height="3" fill="${C('radio')}"/>
    <rect class="body" x="1454" y="571" width="7" height="12" rx="1"/><line class="ic" x1="1458" y1="571" x2="1458" y2="566"/>
    <rect class="body" x="1504" y="569" width="23" height="19" rx="1"/>
    <circle class="led" cx="1509" cy="575" r="1.5" fill="${C('radio')}"/>
    <path class="thin" d="M1513,575 H1522 M1508,581 H1522"/>
  </g>
`);
$('L-labels').insertAdjacentHTML('beforeend', `
  <g data-tech="radio"><text class="lbl-t" x="1490" y="370" text-anchor="middle" style="fill:${C('radio')};font-size:11px">MOTOROLA RADIO</text><text class="lbl-s" x="1490" y="385" text-anchor="middle">REPEATER · FIELD PTT</text>
  <text class="lbl-s" x="1515" y="618" text-anchor="middle">RADIO / IP GATEWAY</text></g>
`);

$('L-labels').insertAdjacentHTML('beforeend', `
  <g data-tech="starlink comms"><text class="lbl-t" x="1138" y="214" text-anchor="middle" style="fill:${C('starlink')};font-size:11px">LEO - STARLINK · ~500 KM</text><text class="lbl-s" x="1138" y="228" text-anchor="middle" style="fill:${C('starlink')}">LOW EARTH ORBIT · BROADBAND</text><text class="leo-note" x="1138" y="241" text-anchor="middle">ILLUSTRATIVE · NOT TO SCALE</text></g>
  <g data-tech="vsat"><text class="lbl-s" x="640" y="30" text-anchor="middle" style="fill:${C('vsat')}">GEO · 35,786 KM</text></g>
  <g data-tech="starlink comms"><text class="lbl-s" x="1048" y="548" text-anchor="middle" style="fill:${C('starlink')}">STARLINK TERMINAL</text><text class="lbl-s" x="1428" y="548" text-anchor="middle" style="fill:${C('starlink')}">STARLINK TERMINAL</text></g>
`);

/* ---------- labels ---------- */
const LABELS = [
  [1530,676,'FIELD TEAM','MOTOROLA RADIO',['radio']],
  [175,676,'HOUSTON NOC','TELEPORT · FIBER CORE',['vsat','fiber','security','drone','radio']],
  [500,676,'INDUSTRIAL PLANT','PRIVATE 5G · IIoT',['g5','iot','security','drone']],
  [760,676,'CLOUD / DATA CENTER','100G FIBER · VMS / NVR',['fiber','security','drone','radio']],
  [990,676,'REMOTE SITE','VSAT TERMINAL',['vsat','security','drone','radio']],
  [1125,676,'OILFIELD','PRIVATE LTE · CBRS',['lte','drone']],
  [1255,676,'WELLPAD','SCADA · IoT SENSORS',['iot']],
  [1385,676,'CREW CAMP','802.11ax WI-FI',['wifi','security','radio']],
  [640,36,'GEO SATELLITE','Ku/Ka-BAND VSAT',['vsat','security','drone','radio']],
];
$('L-labels').insertAdjacentHTML('beforeend', LABELS.map(([x,y,t,sub,techs])=>{
  const w=12, gap=4, tot=techs.length*w+(techs.length-1)*gap;
  const bars=techs.map((k,i)=>`<rect x="${x-tot/2+i*(w+gap)}" y="${y+21}" width="${w}" height="2.4" fill="${C(k)}"/>`).join('');
  return `<g data-tech="${techs.join(' ')}"><text class="lbl-t" x="${x}" y="${y}" text-anchor="middle">${t}</text><text class="lbl-s" x="${x}" y="${y+13}" text-anchor="middle">${sub}</text>${bars}</g>`;
}).join(''));

/* ---------- integrated recovery assets ---------- */
const recoveryAssets=`
  <rect y="721" width="1600" height="219" fill="#0d171f"/>
  <line x1="25" y1="720" x2="1575" y2="720" stroke="#2a343d"/>
  <text class="dimtxt" x="35" y="752" style="fill:#7895a3">RECOVERY ENABLEMENT · QUALIFIED FIELD DELIVERY</text>
  <g data-tech="power">
    <circle cx="150" cy="780" r="9" fill="none" stroke="${C('power')}" stroke-width="1.2"/>
    <path class="panel" d="M160,803 L239,803 L251,836 L148,836 Z"/>
    <path class="thin" d="M180,803 L177,836 M200,803 L203,836 M220,803 L229,836 M154,821 H245"/>
    <path class="ic" d="M173,836 L165,860 M231,836 L239,860"/>
    <rect class="body" x="267" y="809" width="30" height="52" rx="2"/>
    <rect x="273" y="817" width="18" height="7" fill="${C('power')}" opacity=".7"/>
    <path class="thin" d="M272,832 H292 M272,840 H292 M272,849 H292"/>
    <rect class="body" x="334" y="816" width="90" height="40" rx="4"/>
    <circle class="ic" cx="348" cy="836" r="12"/><path class="ic" d="M343,827 L356,836 L343,845 M358,836 H416"/>
    <path class="body" d="M371,816 V800 H383 V816"/><path class="ic" d="M334,858 H424 M340,858 V866 M418,858 V866"/>
    <text class="lbl-s" x="201" y="879" text-anchor="middle">SOLAR</text><text class="lbl-s" x="282" y="879" text-anchor="middle">BATTERY</text><text class="lbl-s" x="379" y="879" text-anchor="middle">EXISTING / BACKUP GEN.</text>
    <text class="lbl-t" x="286" y="914" text-anchor="middle" style="fill:${C('power')}">10 · RESILIENT POWER</text>
  </g>
  <g data-tech="buildings">
    <path class="body" d="M591,819 L610,799 H729 L751,819 V868 H591 Z"/>
    <path class="ic" d="M591,819 H751 M631,819 V868 M691,819 V868"/>
    <rect class="panel" x="602" y="833" width="20" height="15"/><rect class="panel" x="646" y="833" width="30" height="15"/>
    <rect class="panel" x="703" y="833" width="30" height="15"/><rect class="body" x="650" y="850" width="17" height="18"/>
    <path class="thin" d="M610,799 V787 H636 V799"/><circle class="led" cx="611" cy="786" r="2" fill="${C('comms')}"/>
    <text class="lbl-s" x="671" y="884" text-anchor="middle">CONTROL ROOMS · NOCs · SHELTERS</text>
    <text class="lbl-t" x="671" y="914" text-anchor="middle" style="fill:${C('buildings')}">09 · SPARTAN RAPID-BUILD</text>
  </g>
  <g data-tech="pipeline">
    <path class="ic" d="M963,849 H1148" style="stroke-width:10;stroke:#435764"/>
    <rect class="body" x="1032" y="837" width="34" height="24" rx="2"/>
    <path class="ic" d="M1036,836 V864 M1061,836 V864"/>
    <circle cx="1036" cy="839" r="1.6" fill="${C('pipeline')}"/><circle cx="1061" cy="860" r="1.6" fill="${C('pipeline')}"/>
    ${fieldEngineer(1000,834)}${fieldEngineer(1102,834)}
    <path class="ic" d="M1006,822 L1034,838 M1095,821 L1064,839"/>
    <text class="lbl-s" x="1056" y="884" text-anchor="middle">ISOLATE · REPAIR · TEST · VERIFY</text>
    <text class="lbl-t" x="1056" y="914" text-anchor="middle" style="fill:${C('pipeline')}">08 · PIPELINE REHABILITATION</text>
  </g>
  <g data-tech="ai">
    <rect class="body" x="1285" y="796" width="156" height="69" rx="2"/>
    <rect x="1293" y="804" width="140" height="51" fill="#112333"/>
    <path d="M1300,835 L1315,826 L1330,831 L1345,815 L1360,839 L1375,823 L1390,828 L1406,815 L1426,822" fill="none" stroke="${C('ai')}" stroke-width="1.5"/>
    <path class="ic" d="M1350,866 V877 H1376 V866 M1331,879 H1395"/>
    <text class="lbl-s" x="1363" y="790" text-anchor="middle">SCADA + VIDEO + SENSORS + POWER</text>
    <text class="lbl-s" x="1363" y="891" text-anchor="middle">HUMAN REVIEW → WORK ORDER</text>
    <text class="lbl-t" x="1363" y="914" text-anchor="middle" style="fill:${C('ai')}">06 · AI OPERATIONAL INTELLIGENCE</text>
  </g>
  <g data-tech="scada">
    <rect x="1013" y="572" width="22" height="8" fill="${C('scada')}" opacity=".55"/>
    <text class="lbl-s" x="1028" y="541" text-anchor="middle" style="fill:${C('scada')}">02 · RAPID SCADA</text>
  </g>`;
const recoveryLayer=document.createElementNS('http://www.w3.org/2000/svg','g');recoveryLayer.id='ipxnet-recovery-assets';recoveryLayer.innerHTML=recoveryAssets;
svg.insertBefore(recoveryLayer,$('L-hits'));
const lowerBg=recoveryLayer.querySelector('rect');lowerBg.remove();svg.insertBefore(lowerBg,svg.firstElementChild);
svg.querySelectorAll('[data-tech]').forEach(el=>{const parent=el.parentElement.closest('[data-tech]');const inherited=parent?parent.getAttribute('data-tech'):'';el.setAttribute('data-tech',tagsFor(el.getAttribute('data-tech')+' '+inherited));});

/* ---------- hover hit areas + tooltips ---------- */
const NODES = [
  {b:[100,486,150,120], tech:'vsat', t:'Houston NOC & Teleport', p:'24/7 monitoring of every link on this map. Hub earth station for the VSAT network, and the fiber core into cloud and data center.'},
  {b:[930,190,360,100], tech:'starlink', t:'LEO - Starlink · ~500 KM', p:'Starlink operates across multiple LEO shells; its technology overview quotes about 550 km, and a 2026 reconfiguration was announced to lower the ~550 km satellites to ~480 km. This diagram uses ~500 km as a representative illustrative altitude, not a strict scale or claim that every satellite is already at 480 km.'},
  {b:[570,60,140,50], tech:'vsat', t:'GEO VSAT satellite', p:'GEO · 35,786 KM. Ku/Ka-band capacity about 36,000 km up. Hub-and-spoke or mesh networks to sites with no terrestrial option. Round-trip latency of roughly 600 ms.'},
  {b:[420,420,250,175], tech:'g5', t:'Industrial site · Private 5G', p:'Dedicated standalone 5G cell fed by fiber. Carries HD camera backhaul, autonomous vehicles and drones at low latency, separate from public networks.'},
  {b:[695,500,130,90], tech:'fiber', t:'Cloud / Data center', p:'Fiber-connected compute and storage for SCADA historians, video archive and analytics, linked to the NOC over a redundant backbone. A VMS/NVR records authorized IP camera and drone video, with controlled access and retention policies.'},
  {b:[1018,540,62,55], tech:'starlink', t:'Starlink terminal · Remote site', p:'Illustrative flat-panel LEO terminal beside the remote-site VSAT option. Final placement, power, service availability, weather exposure and local approvals require site engineering and vendor confirmation.'},
  {b:[965,520,85,72], tech:'vsat', t:'Remote VSAT terminal', p:'Auto-pointing dish and equipment shelter. Backhauls the oilfield’s private LTE core and crew-camp Wi-Fi over satellite.'},
  {b:[1100,400,62,195], tech:'lte', t:'Private LTE', p:'CBRS or licensed-band cell covering the oilfield. Wide-area coverage for wellpads, vehicles and handhelds with SIM-based security.'},
  {b:[1190,540,85,70], tech:'iot', t:'Wellpad SCADA & IoT', p:'Pumpjack controllers plus pipeline pressure, flow and leak sensors reporting over LTE and Wi-Fi to the NOC (Modbus / DNP3 / MQTT over IP).'},
  {b:[1395,540,66,55], tech:'starlink', t:'Starlink terminal · Crew camp', p:'Illustrative flat-panel LEO terminal providing a complementary access path for the crew camp. It does not replace the existing Wi-Fi, radio, fiber or GEO VSAT architecture.'},
  {b:[1295,530,170,72], tech:'wifi', t:'Crew camp Wi-Fi', p:'802.11ax access points for crew welfare, VoIP and site laptops, separated from operational traffic by VLAN and QoS.'},
];
NODES.push(
  {b:[1465,400,52,165],tech:'radio',t:'Motorola radio · Field voice network',p:'Handheld and mobile radios connect through a Motorola radio repeater for field-team push-to-talk voice. A compatible radio/IP gateway can link approved voice and dispatch services to the site network. Radio standard, equipment compatibility, coverage and spectrum licensing are confirmed during engineering.'},
  {b:[1500,563,35,34],tech:'radio',t:'Radio / IP gateway',p:'A compatible gateway connects the radio network to IP dispatch or remote voice services over the site LAN and engineered VSAT/fiber backhaul. Radio air-interface traffic is not a Wi-Fi or LTE link. Codec, gateway compatibility, delay, QoS and licensing must be validated for the selected Motorola equipment.'},
  {b:[1538,564,36,45],tech:'radio',t:'Field team · Motorola handheld radio',p:'Push-to-talk voice for maintenance, security and recovery teams through the local repeater. The drawing represents a generic Motorola radio-network architecture, not a specific equipment model or an operational coverage guarantee.'}
);
NODES.push(
  {b:[412,525,44,65],tech:'security',t:'Industrial site · IP security camera',p:'PoE IP camera for perimeter and access security. Video travels over private 5G and fiber to a video management system or network video recorder. Video traffic is segmented from operational control traffic.'},
  {b:[565,444,62,50],tech:'drone',t:'Industrial site · Inspection drone',p:'Inspection UAV with a camera payload and private 5G video uplink. Authorized operators review aerial asset footage through the fiber-connected monitoring platform. Flight operation remains subject to local rules and approved procedures.'},
  {b:[1298,500,48,92],tech:'security',t:'Remote perimeter · IP camera security',p:'An IP security camera connects over the site Wi-Fi network. Video is relayed through VSAT backhaul to the NOC and recording platform. Bitrate, resolution and retention are designed around site capacity and security requirements.'},
  {b:[1157,325,68,52],tech:'drone',t:'Oilfield · Drone inspection',p:'Camera-equipped UAV for inspecting pipelines, wellpads and remote infrastructure. Private LTE carries telemetry and aerial video to the site network, with VSAT backhaul to the monitoring platform. Local flight authorization and an approved operating plan are required.'}
);
function fieldEngineer(x,base){
  return `<g data-tech="manpower">${person(x,base,C('manpower'))}
    <path d="M${x-5},${base-26} Q${x},${base-34} ${x+5},${base-26}" fill="none" stroke="${C('manpower')}" stroke-width="2"/>
    <rect class="body" x="${x+6}" y="${base-11}" width="11" height="8" rx="1"/>
    <path class="ic" d="M${x+9},${base-11} V${base-13} H${x+14} V${base-11}"/>
  </g>`;
}
$('L-nodes').insertAdjacentHTML('beforeend',fieldEngineer(270,600)+fieldEngineer(675,588)+fieldEngineer(950,590)+fieldEngineer(1174,595));
$('L-labels').insertAdjacentHTML('beforeend',`<g data-tech="manpower"><text class="lbl-s" x="286" y="624" text-anchor="middle" style="fill:${C('manpower')}">FIELD ENGINEERING</text></g>`);
svg.querySelectorAll('[data-tech]').forEach(el=>{
  const tags=el.getAttribute('data-tech').split(' '); if(!tags.includes('manpower')) tags.push('manpower');
  el.setAttribute('data-tech',tags.join(' '));
});
NODES.push(
  {b:[258,567,35,37],tech:'manpower',t:'IPXCOM Global Manpower',p:'The delivery foundation for every technical solution: global workforce coordination, field engineering, installation, commissioning, local support and maintenance. Selecting Global Manpower reveals the complete infrastructure the team supports.'},
  {b:[663,555,35,37],tech:'manpower',t:'Global Manpower · Industrial field delivery',p:'Local field engineers install, commission and support the connectivity, security and industrial systems at each site. Global Manpower is a delivery capability, not another radio technology.'},
  {b:[938,557,35,37],tech:'manpower',t:'Global Manpower · Remote-site support',p:'Field installation, local maintenance and coordinated troubleshooting keep remote infrastructure supported alongside the wider engineering team.'},
  {b:[1162,562,35,37],tech:'manpower',t:'Global Manpower · Oilfield engineering',p:'Site engineering, installation, commissioning and maintenance support all nine recovery capabilities across oilfield operations.'}
);
NODES.push(
  {b:[140,775,295,104],tech:'power',solution:'power',t:'Resilient Power',p:SOLUTIONS.power.detail+' '+SOLUTIONS.power.qualification},
  {b:[583,784,176,101],tech:'buildings',solution:'buildings',t:'Spartan Rapid-Build Facilities',p:SOLUTIONS.buildings.detail+' '+SOLUTIONS.buildings.qualification},
  {b:[958,798,196,83],tech:'pipeline',solution:'pipeline',t:'Pipeline Repair & Rehabilitation',p:SOLUTIONS.pipeline.detail+' '+SOLUTIONS.pipeline.qualification},
  {b:[1278,790,171,91],tech:'ai',solution:'ai',t:'AI Operational Intelligence',p:SOLUTIONS.ai.detail+' '+SOLUTIONS.ai.qualification},
  {b:[1006,564,41,28],tech:'scada',solution:'scada',t:'Rapid SCADA Recovery',p:SOLUTIONS.scada.detail+' '+SOLUTIONS.scada.qualification}
);
$('L-hits').innerHTML = NODES.map((n,i)=>`<rect class="hit" data-i="${i}" x="${n.b[0]}" y="${n.b[1]}" width="${n.b[2]}" height="${n.b[3]}" tabindex="0" role="button" aria-label="${n.t}" aria-describedby="ipxnet-tip"/>`).join('');
const tip=$('tip'), box=$('sceneBox'), hits=$('L-hits');
tip.setAttribute('role','tooltip');
tip.setAttribute('aria-hidden','true');
function showTip(target) {
  const i=target.dataset.i; if(i==null) return;
  const n=NODES[i], r=target.getBoundingClientRect(), br=box.getBoundingClientRect();
  tip.querySelector('h4').textContent=n.t; tip.querySelector('p').textContent=n.p;
  tip.style.setProperty('--c',C(n.tech)); tip.querySelector('h4').style.color=C(n.tech);
  tip.classList.add('on'); tip.setAttribute('aria-hidden','false');
  const tw=tip.offsetWidth, th=tip.offsetHeight;
  let x=r.left-br.left+r.width/2-tw/2, y=r.top-br.top-th-10;
  if(y<8) y=r.bottom-br.top+10;
  x=Math.max(8,Math.min(br.width-tw-8,x));
  y=Math.max(8,Math.min(br.height-th-8,y));
  tip.style.left=x+'px'; tip.style.top=y+'px';
  if(!locked) setFocus(n.solution || SERVICE_FOR_TECH[n.tech] || n.tech);
}
function hideTip() { tip.classList.remove('on'); tip.setAttribute('aria-hidden','true'); setFocus(locked); }
hits.addEventListener('mouseover', e=>showTip(e.target));
hits.addEventListener('mouseout', e=>{if(e.target.dataset.i!=null) hideTip();});
hits.addEventListener('focusin', e=>showTip(e.target));
hits.addEventListener('focusout', hideTip);
hits.addEventListener('click', e=>showTip(e.target));
root.addEventListener('keydown', e=>{if(e.key==='Escape'){locked=null;hideTip();syncPressed();} if(e.target.classList.contains('hit') && (e.key==='Enter'||e.key===' ')){e.preventDefault();showTip(e.target);}});
$('scene').addEventListener('pointerdown', e=>{if(e.target.dataset.i==null) hideTip();});
$('sceneBox').querySelector('.scene-scroll').addEventListener('scroll', hideTip, {passive:true});

/* ---------- packets ---------- */
const STREAMS = [
  ['power-ops','power',1,1.2,160],['power-field','power',1,1.2,180],
  ['ops-core','buildings',-1,1.2,190],['ai-data','ai',1,1.6,200],
  ['work-order','ai',1,1,140],['repair-verify','pipeline',1,1,180],
  ['radio-field','radio',1,1.2,220],['radio-field','radio',-1,1.2,220],
  ['radio-crew','radio',1,1.1,220],['radio-crew','radio',-1,1.1,220],
  ['radio-gateway','radio',1,1.2,220],['radio-ip','radio',-1,1.2,220],
  ['5g-cam','security',-1,2.2,240],
  ['wifi-camera','security',-1,2,220],
  ['5g-drone','drone',-1,2.5,220],
  ['lte-drone','drone',-1,2.2,200],
  ['vsat-hub','vsat',1,2.2,300],['vsat-hub','vsat',-1,2.2,300],
  ['vsat-rem','vsat',1,2.2,300],['vsat-rem','vsat',-1,2.0,300],
  ['fiber','fiber',1,6.5,560],['fiber','fiber',-1,6.5,560],
  ['fiber-5g','fiber',1,2.5,200],['fiber-5g','fiber',-1,2.5,200],
  ['5g-agv','g5',1,1.8,240],['5g-agv','iot',-1,1.4,200],
  ['lte-pump','lte',1,1.2,200],['lte-pump','iot',-1,1.3,180],
  ['lte-sa','lte',1,1,200],['lte-sa','iot',-1,1.6,180],
  ['lte-sb','lte',1,1,200],['lte-sb','iot',-1,1.6,180],
  ['wifi-w1','wifi',1,2.4,200],['wifi-w1','wifi',-1,2,200],
  ['wifi-w2','wifi',1,2.4,200],['wifi-w2','wifi',-1,2,200],
  ['wifi-sc','iot',-1,1.4,180],
].map(([id,tech,dir,rate,speed])=>{
  const el=$('p-'+id); return {el,len:el.getTotalLength(),tech,dir,rate,speed,acc:Math.random()};
});
const PL=$('L-packets'), NS='http://www.w3.org/2000/svg', packets=[];
const grads=document.createElementNS(NS,'defs');
grads.innerHTML=Array.from(new Set([...Object.keys(TECH),...SOLUTION_KEYS])).map(k=>`<radialGradient id="ipxnet-pk-${k}"><stop offset="0" stop-color="${C(k)}" stop-opacity="1"/><stop offset=".45" stop-color="${C(k)}" stop-opacity=".55"/><stop offset="1" stop-color="${C(k)}" stop-opacity="0"/></radialGradient>`).join('');
svg.prepend(grads);
let spawned=0;
function spawn(s){
  const g=document.createElementNS(NS,'g'); g.setAttribute('data-tech',tagsFor(s.tech));
  const big=s.tech==='fiber'?6:s.tech==='iot'?5:7;
  g.innerHTML=`<circle r="${big}" fill="url(#ipxnet-pk-${s.tech})"/><circle r="${s.tech==='iot'?1.4:1.9}" fill="#fff"/>`;
  PL.appendChild(g); packets.push({s,g,d:0}); spawned++;
}

let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000); last=now;
  if (!root.isConnected) { visibilityObserver.disconnect(); return; }
  if (reduce || !visible || document.hidden) { requestAnimationFrame(frame); return; }
  for(const s of STREAMS){ s.acc+=dt*s.rate; while(s.acc>=1){ s.acc-=1+(Math.random()-.5)*.6; spawn(s);} }
  for(let i=packets.length-1;i>=0;i--){
    const p=packets[i]; p.d+=dt*p.s.speed;
    if(p.d>=p.s.len){ p.g.remove(); packets.splice(i,1); continue; }
    const L=p.s.dir>0?p.d:p.s.len-p.d, pt=p.s.el.getPointAtLength(L);
    const f=Math.min(1,p.d/12,(p.s.len-p.d)/12);
    p.g.setAttribute('transform',`translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`);
    p.g.firstChild.setAttribute('opacity',f.toFixed(2));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- focus ---------- */
let locked=null;
function syncPressed(){root.querySelectorAll('.tech').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.k===locked)));}
function setFocus(k){
  if(k) svg.setAttribute('data-focus',k); else svg.removeAttribute('data-focus');
  root.querySelectorAll('.tech').forEach(b=>b.classList.toggle('active',b.dataset.k===(k||'')));
}

/* ---------- ten recovery solution cards ---------- */
const techs=$('techs');
function showSolution(k){
  const t=SOLUTIONS[k]||SOLUTIONS.manpower;
  root.querySelector('.solution-detail').style.setProperty('--detail-color',t.c);
  $('detail-kicker').textContent='ENERGY RECOVERY & RESILIENCE';
  $('detail-title').textContent=t.name;
  const manpower = k==='manpower';
  $('detail-text').textContent=manpower ? '' : t.detail;
  $('detail-qualification').textContent=manpower ? '' : t.qualification;
  const award=$('manpower-award');
  if(award){
    award.hidden=!manpower;
    award.innerHTML=manpower ? `<div class="manpower-award-copy"><p class="manpower-award-label">IPXCOM GLOBAL FIELD ENGINEERING</p><h4>100 Field Engineers. Global Reach. Award-Winning Integration.</h4><p class="manpower-award-recognition">Recognized by Northrop Grumman as <a class="manpower-award-document-link" href="/library/systems-integration-solutions-ipxcom-spartan.docx" download="" rel="noopener" target="_blank">System Integrator of the Year</a>, selected from a field of 3,000 companies.*</p><p>IPXCOM brings together field engineers, cybersecurity specialists, and infrastructure expertise to support corporate operations worldwide. Our AI cybersecurity platform helps detect, contain, and respond to AI-enabled attacks, malware, and ransomware. For the oil industry, we deliver new-site infrastructure, modernization, repair, and restoration services.</p><p>IPXCOM built 248 Sites for the United Nations Nuclear Test Ban Treaty (CTBTO) VSAT, Starlink, 5G, Cisco, UPS Power</p><p class="manpower-award-close">Build new capabilities. Defend your business. Restore operations.</p><a class="text-link" href="/solutions/">EXPLORE OUR CAPABILITIES <span aria-hidden="true">↗</span></a><small class="manpower-award-footnote">*Award title and eligible-supplier wording follow Northrop Grumman’s 2014 public release.</small></div><a class="manpower-award-image-link" href="/media/northrop-grumman-system-integrator-award-enhanced-v2_a75ece94.png" aria-label="Enlarge award image"><img src="/media/northrop-grumman-system-integrator-award-enhanced-v2_a75ece94.png" alt="Northrop Grumman 2014 Supplier Excellence Award presented to IPX International Systems, Inc." loading="lazy" decoding="async"><span>Open award image ↗</span></a>` : '';
  }
  const powerLink=$('power-link'); if(powerLink) powerLink.hidden=k!=='power';
}
function closeAwardLightbox(){
  const lightbox=document.querySelector('.award-lightbox');
  if(!lightbox) return;
  const restore=lightbox._restoreFocus;
  lightbox.remove();
  document.body.classList.remove('award-lightbox-open');
  if(restore) restore.focus();
}
function openAwardLightbox(link){
  closeAwardLightbox();
  const src=link.getAttribute('href'), alt=link.querySelector('img')?.alt || 'Northrop Grumman award image';
  const lightbox=document.createElement('div');
  lightbox.className='award-lightbox'; lightbox.setAttribute('role','dialog'); lightbox.setAttribute('aria-modal','true'); lightbox.setAttribute('aria-label','Enlarged Northrop Grumman award image');
  lightbox.innerHTML=`<div class="award-lightbox-backdrop" data-award-close="true"></div><div class="award-lightbox-panel" role="document"><button class="award-lightbox-close" type="button" aria-label="Close enlarged award image" title="Close">×</button><img src="${src}" alt="${alt}"><p>Northrop Grumman Supplier Excellence Award · <button class="award-lightbox-return" type="button">Return to Global Manpower</button></p></div>`;
  lightbox._restoreFocus=link;
  document.body.appendChild(lightbox); document.body.classList.add('award-lightbox-open');
  const close=()=>closeAwardLightbox();
  lightbox.querySelector('.award-lightbox-close').addEventListener('click',close);
  lightbox.querySelector('.award-lightbox-return').addEventListener('click',close);
  lightbox.querySelector('[data-award-close]').addEventListener('click',close);
  lightbox.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}});
  lightbox.querySelector('.award-lightbox-close').focus();
}
root.addEventListener('click',e=>{const link=e.target.closest('.manpower-award-image-link');if(link){e.preventDefault();openAwardLightbox(link);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeAwardLightbox();});
for(const [i,k] of SOLUTION_KEYS.entries()){
  const t=SOLUTIONS[k],b=document.createElement('button');b.type='button';
  b.className='tech recovery-card'+(k==='manpower'?' workforce':'');b.dataset.k=k;b.id='ipxnet-solution-'+k;b.style.setProperty('--c',t.c);
  b.setAttribute('aria-pressed','false');b.setAttribute('aria-controls','ipxnet-detail-title');
  b.setAttribute('aria-label',t.name+', select to explore');
  b.innerHTML=`<div class="nm"><i></i>${t.name}</div><div class="sd">${t.summary}</div><div class="card-outcome">${t.outcome}</div><div class="card-action">EXPLORE CAPABILITY ↗</div>`;
  b.addEventListener('mouseenter',()=>{if(!locked)setFocus(k);});b.addEventListener('mouseleave',()=>setFocus(locked));
  b.addEventListener('focus',()=>{if(!locked)setFocus(k);});b.addEventListener('blur',()=>setFocus(locked));
  b.addEventListener('click',()=>{locked=locked===k?null:k;setFocus(locked);syncPressed();showSolution(locked||'manpower');});
  techs.appendChild(b);
}
// Solutions index: a compact list of links instead of ten cards, on every screen (Dec 7).
const SOLUTION_PAGES={manpower:'local-workforce-lifecycle-support',scada:'scada-iot-monitoring-recovery',comms:'protected-fiber-field-communications',security:'security-thermal-site-awareness',drone:'damage-assessment-asset-mapping',ai:'ai-intelligence-maintenance-workflows',iot:'scada-iot-monitoring-recovery',pipeline:'pipeline-detection-integrity-repair',buildings:'operations-facilities-equipment-shelters',power:'distributed-power-gas-integration'};
{const nav=document.createElement('nav');nav.className='mobile-solution-list';nav.setAttribute('aria-label','Recovery solutions');
nav.innerHTML='<p>RECOVERY SOLUTIONS</p><ul>'+SOLUTION_KEYS.map(k=>`<li><a href="/solutions/#${SOLUTION_PAGES[k]}" style="--c:${SOLUTIONS[k].c}"><i></i><span>${SOLUTIONS[k].name}</span><b aria-hidden="true">→</b></a></li>`).join('')+'</ul>';
techs.classList.add('has-mobile-list');techs.insertAdjacentElement('afterend',nav);
nav.querySelectorAll('a').forEach((a,i)=>{const k=SOLUTION_KEYS[i];a.addEventListener('mouseenter',()=>setFocus(k));a.addEventListener('mouseleave',()=>setFocus(locked));a.addEventListener('focus',()=>setFocus(k));a.addEventListener('blur',()=>setFocus(locked));});}
root.querySelector('.workforce-link').addEventListener('click',()=>{locked='manpower';setFocus(locked);syncPressed();showSolution('manpower');$('solution-manpower').focus({preventScroll:true});});
root.querySelector('.reset-view').addEventListener('click',()=>{locked=null;setFocus(null);syncPressed();showSolution('manpower');});
root.addEventListener('keydown',e=>{if(e.key==='Escape')showSolution('manpower');});
showSolution('manpower');

function clock(){ const d=new Date(); $('clock').textContent=d.toISOString().slice(11,19)+' UTC'; }
clock(); const clockTimer=setInterval(()=>{if(!root.isConnected){clearInterval(clockTimer);return;} if(visible && !document.hidden) clock();},1000);
})();
