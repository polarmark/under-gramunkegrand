// Sound engine: recorded beds (looped with crossfades) plus synthesized layers and effects.
(function(){
let ctx=null,master,comp,rev,revIn,noise,isMuted=false,scene=null,group=null,timers=[],sanity=1;
const beds={},BED_FILES={wind:'audio/wind.mp3',cabin:'audio/cabin.mp3',shore:'audio/shore.mp3',room:'audio/room.mp3',row:'audio/row.mp3',choir:'audio/choir.mp3',car:'audio/car.mp3',mine:'audio/mine.mp3',breath:'audio/breath.mp3',lift:'audio/lift.mp3',lampout:'audio/lampout.mp3',knocks:'audio/knocks.mp3',rats:'audio/rats.mp3',bigbreath:'audio/bigbreath.mp3',morning:'audio/morning.mp3',wading:'audio/wading.mp3',underwater:'audio/underwater.mp3'};
// Optional recordings: a missing file loads as null and simply stays silent, so each slot fills in when its file is added.
const OPTIONAL=['knocks','rats','bigbreath','car','mine','breath','lift','lampout','morning','wading','underwater'];
let drone=null,heart=null,tinn=null;
const R=(a,b)=>a+Math.random()*(b-a);
const now=()=>ctx.currentTime;
function safe(f){return function(){try{if(ctx)return f.apply(null,arguments)}catch(e){}}}

function makeNoise(){const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function makeIR(sec=3.5){const n=ctx.sampleRate*sec,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function gain(v,dest){const g=ctx.createGain();g.gain.value=v;if(dest)g.connect(dest);return g}
function pan(p,dest){const s=ctx.createStereoPanner();s.pan.value=p;s.connect(dest);return s}
function filt(type,f,q,dest){const x=ctx.createBiquadFilter();x.type=type;x.frequency.value=f;if(q!=null)x.Q.value=q;if(dest)x.connect(dest);return x}
function nsrc(dest){const s=ctx.createBufferSource();s.buffer=noise;s.loop=true;s.loopStart=R(0,1);s.connect(dest);s.start();return s}
function env(g,t,a,peak,d){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function burst(dest,t,{f=2000,q=1,a=.005,d=.08,peak=.3,type='bandpass'}){const g=gain(0,dest),x=filt(type,f,q,g),s=ctx.createBufferSource();s.buffer=noise;s.connect(x);env(g,t,a,peak,d);s.start(t,R(0,1.5));s.stop(t+a+d+.05)}
function tone(dest,t,{f=440,type='sine',a=.01,d=.5,peak=.2,glide=null}){const o=ctx.createOscillator(),g=gain(0,dest);o.type=type;o.frequency.setValueAtTime(f,t);if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+a+d);o.connect(g);env(g,t,a,peak,d);o.start(t);o.stop(t+a+d+.05);return o}
function every(min,max,fn){let alive=true;const tick=()=>{if(!alive)return;try{fn()}catch(e){}timers.push(setTimeout(tick,R(min,max)*1000))};timers.push(setTimeout(tick,R(min*.3,max*.6)*1000));timers.push({stop(){alive=false}})}

async function loadBed(k){if(beds[k]!==undefined)return beds[k];beds[k]=null;try{const r=await fetch(BED_FILES[k]);if(!r.ok)throw 0;beds[k]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){beds[k]=null}return beds[k]}
function playBed(k,vol,g,o={}){
  // Crossfaded loop: start a new copy 3 s before the old one ends. Optional lowpass (o.lp) and pan (o.pan).
  let alive=true;let dest=g;if(o.pan!=null)dest=pan(o.pan,dest);if(o.lp)dest=filt('lowpass',o.lp,.7,dest);const out=gain(vol,dest);if(o.rev)out.connect(revIn);
  loadBed(k).then(buf=>{if(!buf||!alive)return;const X=Math.min(3,buf.duration/4);
    const go=(t,off)=>{if(!alive)return;const s=ctx.createBufferSource(),e=gain(0,out);s.buffer=buf;s.connect(e);const len=buf.duration-off;
      e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+X);e.gain.setValueAtTime(1,t+len-X);e.gain.linearRampToValueAtTime(0,t+len);
      s.start(t,off);s.stop(t+len+.05);timers.push(setTimeout(()=>go(t+len-X,0),Math.max(0,(t+len-X-now()-1)*1000)))};
    go(now()+.05,R(0,Math.max(0,buf.duration-10)))});
  timers.push({stop(){alive=false}});return out;
}

function once(k,vol,dest,fallback){loadBed(k).then(buf=>{if(!ctx)return;if(!buf){if(fallback)fallback();return}const s=ctx.createBufferSource();s.buffer=buf;s.connect(gain(vol,dest));s.start()})}
function lamp(dest,vol=.5){once('lampout',vol,dest,()=>{const t=now();burst(dest,t,{f:2500,q:2,d:.03,peak:vol*.6});tone(dest,t+.02,{f:120,a:.005,d:.35,peak:vol*.25,glide:40})})}
function seamBreath(g){const bg=gain(.05,g),lf=ctx.createOscillator(),lg=gain(.045,bg.gain);lf.frequency.value=.11;lf.connect(lg);lf.start();nsrc(filt('lowpass',170,.8,bg))}
// Synth layers
function hum(g,v=.02){const o=ctx.createOscillator(),o2=ctx.createOscillator(),h=gain(v,g);o.frequency.value=50;o2.frequency.value=100;o2.connect(gain(.4,h));o.connect(h);o.start();o2.start();return [o,o2]}
function scratch(dest,p,lp=1800,vol=.5){const pn=pan(p,dest),l=filt('lowpass',lp,.7,gain(vol,pn));let t=now()+.05;const n=Math.floor(R(8,18));for(let i=0;i<n;i++){burst(l,t,{f:R(2200,4200),q:2.5,a:.004,d:R(.04,.09),peak:R(.25,.5)});t+=R(.08,.22)}}
function drips(g){const out=gain(.5,g);out.connect(revIn);every(.6,2.8,()=>{const p=pan(R(-.8,.8),out);tone(p,now(),{f:R(900,1700),a:.002,d:.07,peak:.18,glide:R(400,700)})})}
function rats(g){every(3,8,()=>{const p=pan(R(-.9,.9),g);const t=now();if(Math.random()<.5){for(let i=0;i<Math.floor(R(2,5));i++)tone(p,t+i*R(.06,.14),{f:R(3200,5200),a:.005,d:.05,peak:.05,glide:R(2600,4800)})}else{let s=t;for(let i=0;i<Math.floor(R(6,14));i++){burst(p,s,{f:R(1500,3500),q:1.5,d:.025,peak:.12});s+=R(.03,.07)}}})}
function formants(src,dest,vol){const out=gain(vol,dest);[[600,8,1],[1040,10,.5],[2250,12,.25]].forEach(([f,q,a])=>src.connect(filt('bandpass',f,q,gain(a,out))));return out}
function chant(g){const out=gain(.0,g);out.gain.linearRampToValueAtTime(.35,now()+6);[98,146.8,73.4].forEach((f,i)=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=R(-8,8);const fm=formants(o,out,.5);const lfo=ctx.createOscillator(),lg=gain(.25,fm.gain);lfo.frequency.value=R(.05,.12);lfo.connect(lg);lfo.start();o.start()});out.connect(revIn)}
function cry(dest){const p=pan(R(-.8,.8),dest),out=gain(0,p);out.connect(revIn);const o=ctx.createOscillator(),t=now();o.type='sawtooth';o.frequency.setValueAtTime(280,t);o.frequency.linearRampToValueAtTime(410,t+1.2);o.frequency.linearRampToValueAtTime(390,t+2);o.frequency.exponentialRampToValueAtTime(220,t+3.6);formants(o,out,.6);out.gain.linearRampToValueAtTime(.12,t+.8);out.gain.linearRampToValueAtTime(.09,t+2.4);out.gain.linearRampToValueAtTime(0,t+3.8);o.start(t);o.stop(t+4)}
function murmur(g,v){const out=gain(v,g);[350,520,780].forEach(f=>{const x=filt('bandpass',f,3,out),s=ctx.createBufferSource();s.buffer=noise;s.loop=true;const am=gain(.5,null);s.connect(am);am.connect(x);const lfo=ctx.createOscillator(),lg=gain(.45,am.gain);lfo.frequency.value=R(2.5,4);lfo.connect(lg);lfo.start();s.start()})}
function clock(g){every(1,1,()=>burst(g,now(),{f:3500,q:4,d:.02,peak:.08}))}
function gulls(g){every(6,14,()=>{const p=pan(R(-1,1),g),t=now();for(let i=0;i<Math.floor(R(2,4));i++)tone(p,t+i*.25,{f:R(1300,1700),type:'triangle',a:.02,d:.18,peak:.03,glide:R(900,1100)})})}
function fan(g){nsrc(filt('lowpass',380,.5,gain(.05,g)));const o=ctx.createOscillator();o.frequency.value=118;o.connect(gain(.008,g));o.start()}
function hiss(g){nsrc(filt('highpass',5500,.5,gain(.012,g)))}
function steps(dest,n=4){const t=now();for(let i=0;i<n;i++){burst(dest,t+i*.55,{f:R(300,600),q:.8,a:.01,d:.18,peak:.12+i*.06,type:'lowpass'});burst(dest,t+i*.55+.05,{f:R(1500,2500),q:2,d:.06,peak:.05})}}

const SCENES={
title:g=>{playBed('wind',.18,g)},
office:g=>{playBed('choir',.22,g,{lp:450,pan:-.7});playBed('room',.5,g);playBed('wind',.22,g);hum(g);every(15,30,()=>scratch(g,-.7,1400,.35))},
wall:g=>{playBed('choir',.4,g,{lp:900,pan:-.5});playBed('room',.35,g);playBed('wind',.15,g);hum(g);every(3,7,()=>scratch(g,R(-.8,-.3),2000,.6))},
cellar:g=>{playBed('choir',.75,g,{rev:1});drips(g);rats(g);nsrc(filt('lowpass',140,.7,gain(.08,g)))},
tunnel:g=>{playBed('choir',.5,g,{rev:1});drips(g);chant(g);playBed('cabin',.18,g)},
boat:g=>{playBed('cabin',.9,g);playBed('wind',.18,g)},
house:g=>{playBed('wind',.55,g);playBed('shore',.18,g);clock(g);hiss(g);every(22,40,()=>cry(g))},
hall:g=>{playBed('room',.3,g);fan(g);murmur(g,.05);every(8,16,()=>tone(g,now(),{f:R(2400,3200),type:'triangle',d:.25,peak:.03}))},
shore:g=>{playBed('shore',.85,g);playBed('wind',.4,g);gulls(g);every(12,22,()=>steps(pan(R(-.9,-.4),g),3))},
desk:g=>{playBed('shore',.4,g,{lp:900});playBed('wind',.15,g);murmur(g,.012);hum(g,.01)},
drive:g=>{playBed('car',.7,g);playBed('wind',.14,g)},
pit:g=>{playBed('mine',.55,g);nsrc(filt('lowpass',90,.7,gain(.09,g)));const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=47;o.connect(filt('lowpass',140,.7,gain(.012,g)));o.start();every(9,18,()=>burst(pan(R(-.8,.8),g),now(),{f:R(900,1600),q:6,d:.4,peak:.03}))},
mineoff:g=>{playBed('room',.45,g);playBed('wind',.3,g,{lp:1200});hum(g,.025);clock(g)},
lift:g=>{playBed('lift',.6,g);playBed('choir',.25,g,{rev:1});drips(g)},
pool:g=>{playBed('choir',.4,g,{rev:1});drips(g)},
queen:g=>{playBed('choir',.45,g,{rev:1});playBed('breath',.7,g);seamBreath(g)},
lamps:g=>{playBed('room',.3,g);fan(g);murmur(g,.05);[2,5,8.5,12].forEach(d=>timers.push(setTimeout(()=>{if(ctx)lamp(g,.35)},d*1000)))},
morning:g=>{playBed('morning',.6,g);playBed('room',.2,g)},
wade:g=>{playBed('shore',.3,g,{lp:700});timers.push(setTimeout(()=>{if(ctx)once('wading',.8,g)},1500))},
under:g=>{playBed('underwater',.7,g);nsrc(filt('lowpass',260,.7,gain(.05,g)))},
end:g=>{}
};

function setDrone(){if(!drone)return;const k=1-sanity;drone.g.gain.setTargetAtTime(.025+k*.12,now(),2);drone.o.forEach((o,i)=>o.detune.setTargetAtTime((i-1)*(4+k*30),now(),2));
  heart.g.gain.setTargetAtTime(sanity<.4?(.4-sanity)*1.2:0,now(),1.5);tinn.gain.setTargetAtTime(sanity<.25?.004:0,now(),3)}

window.Sound={
start(){if(ctx){try{if(ctx.state==='suspended')ctx.resume()}catch(e){}return}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{
  ctx=new AC();noise=makeNoise();comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.connect(ctx.destination);
  master=gain(isMuted?0:.9,comp);rev=ctx.createConvolver();rev.buffer=makeIR();revIn=gain(.5,rev);rev.connect(gain(.6,master));
  const dg=gain(.03,filt('lowpass',320,.5,master));drone={g:dg,o:[55,55.3,82.6].map(f=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(dg);o.start();return o})};
  const hg=gain(0,master);heart={g:hg};const beat=()=>{if(!ctx)return;const t=now();tone(hg,t,{f:58,a:.01,d:.18,peak:.9,glide:40});tone(hg,t+.28,{f:52,a:.01,d:.2,peak:.6,glide:38});setTimeout(beat,1050)};beat();
  const to=ctx.createOscillator();to.frequency.value=7400;tinn=gain(0,master);to.connect(tinn);to.start();
  Object.keys(BED_FILES).filter(k=>!OPTIONAL.includes(k)).forEach(loadBed);setDrone();if(ctx.state==='suspended')ctx.resume();
}catch(e){ctx=null}},
setScene:safe(function(name){if(!SCENES[name])name='end';if(name===scene)return;scene=name;
  const old=group,oldTimers=timers;timers=[];
  if(old){old.gain.setTargetAtTime(0,now(),.8);setTimeout(()=>{oldTimers.forEach(t=>t&&t.stop?t.stop():clearTimeout(t));try{old.disconnect()}catch(e){}},4000)}
  group=gain(0,master);group.gain.setTargetAtTime(1,now(),.9);SCENES[name](group)}),
sfx:safe(function(n){const t=now(),m=master;
  if(n==='scratch')scratch(m,-.6,1800,.6);
  if(n==='lamp')lamp(m,.8);
  else if(n==='knock3'){const l=filt('lowpass',400,.7,gain(.9,pan(-.5,m)));[0,.42,.84].forEach(d=>{tone(l,t+d,{f:95,a:.003,d:.16,peak:.8,glide:60});burst(l,t+d,{f:300,q:.7,d:.08,peak:.4,type:'lowpass'})})}
  else if(n==='chime'){tone(m,t,{f:880,d:.5,peak:.06});tone(m,t+.14,{f:1318.5,d:.7,peak:.05})}
  else if(n==='flinch'||n==='flinch2'){
    // Sanity loss: low thump plus a short scrape of clashing strings and a noise burst; flinch2 (losing 2) is longer and heavier.
    const big=n==='flinch2',k=big?1.6:1,hp=filt('highpass',300,.7,m);
    tone(m,t,{f:70,a:.005,d:.35*k,peak:.5,glide:38});burst(m,t,{f:1800,q:.9,a:.003,d:.09*k,peak:.45});
    [466.2,493.9,523.3,554.4].forEach(f=>{tone(hp,t+.005,{f,type:'sawtooth',a:.006,d:.32*k,peak:.055,glide:f*.94});tone(revIn,t+.005,{f,type:'sawtooth',a:.006,d:.4*k,peak:.04})});
    if(big){tone(m,t+.12,{f:55,a:.005,d:.5,peak:.4,glide:30});burst(m,t+.12,{f:900,q:.8,a:.004,d:.18,peak:.3})}}
  else if(n==='gain'){[392,493.9,587.3].forEach((f,i)=>tone(m,t+i*.05,{f,d:1.4,a:.15,peak:.035}))}
  else if(n==='truth'){[[110,1],[220,.5],[303,.35],[594,.2],[880,.08]].forEach(([f,a])=>{tone(m,t,{f,a:.005,d:7,peak:.18*a});tone(revIn,t,{f,a:.005,d:7,peak:.25*a})})}
  else if(n==='page'){for(let i=0;i<3;i++)burst(m,t+i*.09,{f:R(2500,5000),q:.6,a:.02,d:.12,peak:.12})}
  else if(n==='hatch'){const o=ctx.createOscillator(),g=gain(0,m);o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.linearRampToValueAtTime(110,t+.9);o.connect(filt('bandpass',600,3,g));env(g,t,.2,.12,.9);o.start(t);o.stop(t+1.2);tone(m,t+1.1,{f:60,a:.005,d:.4,peak:.7,glide:35});burst(revIn,t+1.1,{f:200,type:'lowpass',d:.3,peak:.5})}
  else if(n==='chairs'){for(let i=0;i<40;i++){const s=t+R(0,.8);const p=pan(R(-1,1),m);const o=ctx.createOscillator(),g=gain(0,p);o.type='sawtooth';o.frequency.setValueAtTime(R(180,400),s);o.frequency.linearRampToValueAtTime(R(250,600),s+.3);o.connect(filt('bandpass',R(800,1600),4,g));env(g,s,.02,.03,.3);o.start(s);o.stop(s+.4)}}
  else if(n==='key'){burst(m,t,{f:R(2500,4200),q:3,a:.001,d:.025,peak:.05});burst(m,t+.012,{f:180,q:1,a:.001,d:.03,peak:.04,type:'lowpass'})}
  else if(n==='cry')cry(m);
  else if(n==='phone'){burst(m,t,{f:2000,q:1,d:.02,peak:.3});const b=beds.shore;if(b){const s=ctx.createBufferSource(),g=gain(0,filt('bandpass',1400,.6,m));s.buffer=b;s.connect(g);g.gain.linearRampToValueAtTime(.4,t+.6);g.gain.linearRampToValueAtTime(0,t+5);s.start(t,R(0,b.duration-6));s.stop(t+5.2)}}
  else if(n==='steps')steps(pan(-.6,m),5);
  else if(n==='oar'){const b=beds.row;if(b){const s=ctx.createBufferSource(),g=gain(.7,m);s.buffer=b;s.connect(g);s.start(t,0);s.stop(t+Math.min(8,b.duration))}else burst(m,t,{f:600,q:.5,a:.2,d:.6,peak:.2})}
}),
// Jump scare: the scene sound drops to near silence for about a second, then the recording hits. onHit fires at the hit.
scare:safe(function(k,onHit){const g=group,t=now();loadBed(k);
  if(g){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.04,t,.12)}if(drone)drone.g.gain.setTargetAtTime(.003,t,.12);
  setTimeout(()=>{if(!ctx)return;once(k,k==='bigbreath'?1:1.3,master);if(onHit)try{onHit()}catch(e){}
    setTimeout(()=>{if(g===group&&g)g.gain.setTargetAtTime(1,now(),1.2);setDrone()},k==='rats'?2600:1800)},1150)}),
setSanity:safe(function(x){sanity=Math.max(0,Math.min(1,x));setDrone()}),
setMuted(b){isMuted=!!b;try{if(ctx)master.gain.setTargetAtTime(isMuted?0:.9,ctx.currentTime,.2)}catch(e){}},
get muted(){return isMuted}
};
})();
