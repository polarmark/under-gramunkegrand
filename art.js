// Nordic noir scene art for Under Gramunkegrand. Each entry returns SVG markup for a 800x400 viewBox.
(function(){
const D=`<defs>
<linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b131b"/><stop offset="1" stop-color="#26343f"/></linearGradient>
<linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a55"/><stop offset="1" stop-color="#8a98a0"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16222b"/><stop offset="1" stop-color="#05090c"/></linearGradient>
<radialGradient id="sod"><stop offset="0" stop-color="#ffb35c" stop-opacity=".75"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
<radialGradient id="cold"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".3"/><stop offset="1" stop-color="#bfe3ff" stop-opacity="0"/></radialGradient>
<radialGradient id="grn"><stop offset="0" stop-color="#7fe0cf" stop-opacity=".6"/><stop offset="1" stop-color="#7fe0cf" stop-opacity="0"/></radialGradient>
<radialGradient id="red"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>
<linearGradient id="fogG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb3bf" stop-opacity="0"/><stop offset=".5" stop-color="#9fb3bf" stop-opacity=".28"/><stop offset="1" stop-color="#9fb3bf" stop-opacity="0"/></linearGradient>
<radialGradient id="cu"><stop offset="0" stop-color="#4fe0c0" stop-opacity=".8"/><stop offset="1" stop-color="#1b6b5c" stop-opacity="0"/></radialGradient>
<filter id="blr"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="1.4"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="1" seed="5"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="warp"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="2" seed="9"><animate attributeName="seed" values="1;9;4;7" dur="1.2s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="0" id="warpd"/></filter>
<radialGradient id="vig" cx=".5" cy=".45" r=".78"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
<pattern id="snowP" width="120" height="120" patternUnits="userSpaceOnUse">${[[10,20],[60,8],[95,40],[30,70],[80,90],[45,110],[110,75],[15,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#dfe8ee" opacity=".6"/>`).join('')}</pattern>
</defs>`;

const glow=(x,y,r,g,cls='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" class="${cls}"/>`;
const fog=(y,h,o=1)=>`<rect class="fog" x="-100" y="${y}" width="1000" height="${h}" fill="url(#fogG)" filter="url(#blr)" opacity="${o}"/>`;
const snow=`<rect class="snow" x="0" y="-120" width="800" height="520" fill="url(#snowP)"/>`;
const sky=(g='skyN')=>`<rect width="800" height="400" fill="url(#${g})"/>`;
const rat=(x,y,s=1,eye=true)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="14" ry="7" fill="#04070a"/><circle cx="13" cy="-4" r="5.5" fill="#04070a"/><circle cx="10" cy="-9" r="2.2" fill="#04070a"/><path d="M-13 1q-18 8-30-3" stroke="#04070a" stroke-width="2.2" fill="none"/>${eye?`<circle cx="16" cy="-5" r="1.4" fill="#ff4d4d"/>`:''}</g>`;
const ratBack=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="7" fill="#04070a"/><circle cy="-8" r="5" fill="#04070a"/><circle cx="-4" cy="-13" r="2" fill="#04070a"/><circle cx="4" cy="-13" r="2" fill="#04070a"/><path d="M0 6q4 10-6 14" stroke="#04070a" stroke-width="1.6" fill="none"/></g>`;
const person=(x,y,s=1,c='#0a1016')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-9 0l2-26q7-6 14 0l2 26z"/><path d="M-6 -24q6-16 12 0z"/><circle cy="-30" r="6"/></g>`;
const head=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#05090c"><circle r="9"/><path d="M-16 22q0-14 16-14t16 14z"/></g>`;
const pine=(x,y,h,c='#060b0d')=>`<path d="M${x} ${y-h}l${h*.18} ${h*.3}h${-h*.08}l${h*.22} ${h*.32}h${-h*.1}l${h*.26} ${h*.38}h${-h*1.0}l${h*.26} ${-h*.38}h${-h*.1}l${h*.22} ${-h*.32}h${-h*.08}z" fill="${c}"/>`;
const turbine=(x,base,h,light=true)=>`<line x1="${x}" y1="${base}" x2="${x}" y2="${base-h}" stroke="#7d8b92" stroke-width="2"/><g transform="translate(${x} ${base-h})"><g class="spin"><path d="M0 0l-1.5-${h*.42} 3 0zM0 0l${h*.36} ${h*.21}-1.5 2.6zM0 0l-${h*.36} ${h*.21} 1.5 2.6z" fill="#8f9ca2"/></g>${light?`<circle r="2.2" fill="#ff3b3b" class="blink"/>`:''}</g>`;
const spire=(x,y,s=1,c='#16222c')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-6 0l6-120 6 120z"/><rect x="-18" y="0" width="36" height="70"/><path d="M-22 70h44v10h-44z"/></g>`;
const stepGable=(x,y,w,h,c)=>`<path d="M${x} 400V${y+h*.3}l${w*.12} 0 0-${h*.12} ${w*.14} 0 0-${h*.12} ${w*.48} 0 0 ${h*.12} ${w*.14} 0 0 ${h*.12} ${w*.12} 0V400z" fill="${c}"/>`;
const water=(y,c='#9fb3bf')=>`<g class="waves" stroke="${c}" stroke-opacity=".18" fill="none">${[0,1,2,3,4,5].map(i=>`<path d="M${-40+i*7} ${y+i*16+8}q40-6 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"/>`).join('')}</g>`;
const laptop=(x,y,s=1,c='#bfe3ff')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0l10-70h100l10 70z" fill="#0a1218"/><path d="M-50 -6l8-58h84l8 58z" fill="${c}" opacity=".85"/>${[0,1,2,3,4].map(i=>`<rect x="-38" y="${-56+i*9}" width="${60-i*7}" height="2.5" fill="#0a1218" opacity=".4"/>`).join('')}<path d="M-75 0h150l-8 8h-134z" fill="#10181e"/></g>`;

const A={
lane:(dawn)=>`${sky(dawn?'skyD':'skyN')}
${dawn?'':`<circle cx="560" cy="70" r="20" fill="#dfe8ee" opacity=".7"/>${glow(560,70,70,'cold')}`}
${spire(400,135,1,dawn?'#3d4b55':'#16222c')}
${stepGable(300,150,120,90,dawn?'#2f3c46':'#141f28')}${stepGable(415,140,110,90,dawn?'#283540':'#111a22')}
${fog(150,120,dawn?.9:.55)}
<polygon points="0,0 290,90 290,400 0,400" fill="${dawn?'#1c262e':'#0c141a'}"/>
<polygon points="800,0 510,90 510,400 800,400" fill="${dawn?'#18222a':'#0a1116'}"/>
${dawn?'':`<polygon points="70,120 120,134 120,190 70,180" fill="#ffcf8a" class="lamp"/>${glow(95,160,130,'sod','lamp')}`}
<polygon points="170,150 205,160 205,205 170,197" fill="#05090c"/><polygon points="630,150 595,160 595,205 630,197" fill="#05090c"/>
<polygon points="290,400 510,400 510,330 290,330" fill="${dawn?'#2a353d':'#141d24'}"/>
${dawn?'':rat(430,372,1.1)}
${fog(270,150,.6)}${dawn?'':snow}`,

office:()=>`<rect width="800" height="400" fill="#070c10"/>
<rect x="210" y="40" width="300" height="220" fill="url(#skyN)"/>
${spire(330,140,.6)}${stepGable(380,150,90,60,'#111a22')}${stepGable(230,170,100,50,'#0f171e')}
<rect x="210" y="40" width="300" height="220" fill="url(#snowP)" class="snow" opacity=".7"/>
<path d="M210 40h300v220h-300z" fill="none" stroke="#16212a" stroke-width="10"/><path d="M360 40v220M210 150h300" stroke="#16212a" stroke-width="6"/>
<rect x="0" y="300" width="800" height="100" fill="#0b1217"/>
${laptop(300,300,1.1)}${glow(300,260,120,'cold')}
<rect x="610" y="220" width="70" height="80" rx="4" fill="#0e161c"/><rect x="622" y="236" width="46" height="26" fill="#05090c"/><circle cx="672" cy="285" r="2.5" fill="#ff3b3b" class="blink"/>
<path d="M705 60l14 40-8 30 18 50M740 120l-10 40 12 30" stroke="#1a2630" stroke-width="2" fill="none"/>
<g transform="translate(560 300)"><ellipse rx="22" ry="6" fill="#0e161c"/><path d="M-14 -4q-4-20 14-20t14 20" fill="#c79a52" opacity=".7"/></g>`,

wall:()=>`<rect width="800" height="400" fill="#0c1318"/>
${glow(120,300,220,'cold')}
<path d="M300 0l20 70-14 40 30 70-10 60 26 90M480 30l-20 60 18 50-12 80M610 0l10 60-20 40" stroke="#05090c" stroke-width="2.5" fill="none"/>
<g stroke="#05090c" stroke-width="1.6" opacity=".9">${[0,1,2,3].map(i=>`<path d="M${420+i*9} 150l${-6+i} 90"/>`).join('')}${[0,1,2,3].map(i=>`<path d="M${520+i*8} 200l${-4+i} 70"/>`).join('')}</g>
<ellipse cx="470" cy="210" rx="90" ry="120" fill="#000" opacity=".25" class="breathe"/>
<rect x="40" y="200" width="120" height="200" fill="#0b1217"/><rect x="58" y="230" width="84" height="50" fill="#05090c"/><circle cx="140" cy="300" r="3" fill="#ff3b3b" class="blink"/>`,

cellar:()=>`<rect width="800" height="400" fill="#050809"/>
${[0,1,2,3].map(i=>`<path d="M${120+i*40} 400V${200-i*20}q${280-i*40} ${-170+i*40} ${560-i*80} 0V400" stroke="#141c20" stroke-width="${14-i*3}" fill="none"/>`).join('')}
${glow(400,215,230,'sod','lamp')}
<path d="M380 340l8-90h24l8 90z" fill="#0b0f11"/><path d="M362 250l38-14 38 14-38 10z" fill="#2b2014"/><rect x="430" y="214" width="5" height="22" fill="#e9dcc0"/><circle cx="432.5" cy="211" r="3.5" fill="#ffcf8a" class="lamp"/>
${[[0,330,.9],[1,355,1],[2,382,1.15]].map(([r,y,s])=>[...Array(9)].map((_,i)=>ratBack(160+i*60+(r%2)*25,y,s)).join('')).join('')}
${[[180,250],[620,262],[250,290],[560,300]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#ff4d4d"/><circle cx="${x+5}" cy="${y}" r="1.6" fill="#ff4d4d"/>`).join('')}`,

ledger:()=>`<rect width="800" height="400" fill="#050809"/>${glow(400,200,330,'sod','lamp')}
<path d="M150 330l250-30 250 30v-230l-250-25-250 25z" fill="#d8ccae" opacity=".9"/><path d="M400 75v225" stroke="#6b5a3e" stroke-width="2"/>
${[...Array(12)].map((_,i)=>`<path d="M185 ${120+i*16}h${150-(i*7)%40}M${355-(i*11)%30} ${120+i*16}h28M430 ${118+i*16}h${130-(i*9)%50}M${590-(i*5)%20} ${118+i*16}h28" stroke="#3a2e1e" stroke-width="2" opacity=".75"/>`).join('')}
<path d="M600 300l40-6v-200l-40-4z" fill="#a83232" opacity=".18"/>
<rect x="690" y="140" width="7" height="90" fill="#e9dcc0"/><circle cx="693.5" cy="134" r="5" fill="#ffcf8a" class="lamp"/>`,

tunnel:()=>`<rect width="800" height="400" fill="#03060a"/>
${[0,1,2,3,4].map(i=>`<path d="M${60+i*55} 400V${180-i*12}q${340-i*55} ${-190+i*30} ${680-i*110} 0V400" stroke="#0e1519" stroke-width="${18-i*3}" fill="none"/>`).join('')}
<rect x="0" y="300" width="800" height="100" fill="url(#sea)"/>${water(300,'#7fe0cf')}
<path d="M320 300q80 14 160 0l-20 12h-120z" fill="#05090c"/>
${[350,400,450].map(x=>`<rect x="${x-3}" y="276" width="6" height="16" fill="#7fe0cf" class="lamp"/>${glow(x,284,40,'grn','lamp')}<rect x="${x-1}" y="320" width="2" height="30" fill="#7fe0cf" opacity=".25"/>`).join('')}
${[...Array(7)].map((_,i)=>rat(250+i*14,300,.4,false)).join('')}`,

boat:()=>`${sky()}<rect x="0" y="230" width="800" height="170" fill="url(#sea)"/>
<path d="M40 230q20-26 60-26 10-20 40-20t40 20h40q40 0 50 26z" fill="#070c10"/><path d="M110 184h30v-26h-30z" fill="#070c10"/><path d="M110 158l15-12 15 12z" fill="#070c10"/><rect x="122" y="198" width="6" height="8" fill="#ffcf8a" class="lamp"/>
${fog(170,90,1.2)}${water(236)}
<path d="M520 400q60-90 280-110v110z" fill="#05090c"/>
${[600,660,720].map((x,i)=>`<rect x="${x-3}" y="${312-i*10}" width="6" height="14" fill="#7fe0cf" class="lamp"/>${glow(x,318-i*10,46,'grn','lamp')}`).join('')}
${snow}`,

house:()=>`${sky()}<path d="M0 270q200-60 420-40t380 10v160h-800z" fill="#080d10"/>
${[40,90,140,620,680,740,770].map((x,i)=>pine(x,280-i%3*8,120+i%2*40)).join('')}
<path d="M300 210l90-60 90 60v70h-180z" fill="#2a0f0f"/><path d="M300 210l90-60 90 60" stroke="#d8d2c4" stroke-width="3" fill="none" opacity=".5"/>${[330,370,420].map(x=>`<rect x="${x}" y="225" width="20" height="24" fill="#05090c"/>`).join('')}
<rect x="0" y="300" width="800" height="100" fill="url(#sea)"/>${water(300)}
<path d="M360 300h18v34h-18z" fill="#0a0f12"/><path d="M340 300h140v6h-140z" fill="#0c1216"/>
${[490,515,540].map(x=>`<rect x="${x-2}" y="288" width="4" height="10" fill="#7fe0cf" class="lamp"/>${glow(x,292,30,'grn','lamp')}`).join('')}
<g class="breathe" opacity=".35"><ellipse cx="640" cy="330" rx="10" ry="34" fill="#cfe0e8" filter="url(#soft)"/><circle cx="640" cy="292" r="8" fill="#cfe0e8" filter="url(#soft)"/></g>
${fog(250,120)}${snow}`,

notes:()=>`<rect width="800" height="400" fill="#06090b"/>${glow(400,210,300,'sod','lamp')}
<rect x="0" y="260" width="800" height="140" fill="#140f0b"/>
<path d="M200 300l160-30 120 40-150 40z" fill="#e7e0cf" opacity=".85"/><path d="M420 280l170-20 30 70-170 20z" fill="#d9d3c1" opacity=".8"/>
${[0,1,2,3,4,5].map(i=>`<path d="M${240+i*6} ${300+i*7}l${90-i*4} ${-14+i}" stroke="#2b2b2b" stroke-width="1.5" opacity=".6"/>`).join('')}
<circle cx="520" cy="300" r="14" fill="none" stroke="#c8323c" stroke-width="2.5"/><circle cx="555" cy="292" r="11" fill="none" stroke="#c8323c" stroke-width="2.5"/>
<path d="M380 250v-60q0-14 10-22h20q10 8 10 22v60z" fill="#e7d9b8" opacity=".25"/><rect x="384" y="250" width="32" height="14" fill="#3a2c1c"/><circle cx="400" cy="220" r="8" fill="#ffcf8a" class="lamp"/>
<rect x="640" y="80" width="110" height="140" fill="#0b1218"/><rect x="640" y="80" width="110" height="140" fill="url(#skyN)" opacity=".7"/><path d="M695 80v140M640 150h110" stroke="#06090b" stroke-width="5"/>`,

island:()=>`${sky('skyD')}<rect x="0" y="210" width="800" height="190" fill="#25323a"/>
${[120,190,260,330,560,630,700].map((x,i)=>turbine(x,212,70+i%2*12)).join('')}
${water(214,'#dfe8ee')}
<path d="M0 290q180-40 400-30t400 20v120h-800z" fill="#141c21"/>
<path d="M460 250h220v50h-220z" fill="#3a1414"/><path d="M450 250l120-30 120 30z" fill="#1a1012"/><rect x="540" y="268" width="40" height="32" fill="#e8c27a" opacity=".7"/>
${[...Array(9)].map((_,i)=>person(130+i*38,330+i%2*4,.9,'#0e1418')).join('')}
${fog(200,120,1.3)}`,

hall:()=>`<rect width="800" height="400" fill="#0a0e11"/>
<rect x="220" y="30" width="360" height="200" fill="#d9e6ee" opacity=".9"/>${glow(400,130,240,'cold')}
${[60,90,70,110,85,130].map((h,i)=>`<rect x="${250+i*52}" y="${200-h-i*12}" width="34" height="${h}" fill="#7d8b92"/>`).join('')}
<text x="400" y="220" text-anchor="middle" font-size="12" fill="#3a4a55" font-family="Spectral,serif">Synergies</text>
${person(600,320,1.6,'#05090c')}
${[[0,370,1.1],[1,335,1],[2,305,.9]].map(([r,y,s])=>[...Array(10)].map((_,i)=>head(80+i*72+(r%2)*36,y,s)).join('')).join('')}
<g transform="translate(740 250)" fill="#05090c"><circle r="9"/><path d="M-16 22q0-14 16-14t16 14z"/><path d="M8 0l10-60 6 1-8 60z"/></g>`,

fisher:()=>`<rect width="800" height="400" fill="#0a0e11"/>
<rect x="420" y="30" width="360" height="200" fill="#d9e6ee" opacity=".55"/>${glow(600,130,300,'cold')}
<g transform="translate(330 400)"><path d="M-110 0q-10-200 30-250q80-40 160 0 40 50 30 250z" fill="#0b1013"/><circle cy="-280" r="40" fill="#0b1013"/>
<path d="M-60 -20q-10-160 20-200q40-20 80 0 30 40 20 200z" fill="#1b130c"/>
${[0,1,2,3,4,5].map(i=>`<path d="M${-40+i*14} -30q${-6+i*2} -80 0 -170" stroke="#3b2a1a" stroke-width="2" fill="none"/>`).join('')}
<ellipse cy="-120" rx="30" ry="70" fill="#000" opacity=".8"/>${glow(0,-120,60,'grn','breathe')}</g>
${[...Array(6)].map((_,i)=>head(520+i*48,380,1)).join('')}`,

shore:()=>`${sky()}<rect x="0" y="200" width="800" height="200" fill="url(#sea)"/>
<rect x="560" y="186" width="60" height="12" fill="#cfd8de" opacity=".6"/>${[566,580,594,608].map(x=>`<circle cx="${x}" cy="190" r="1.3" fill="#ffd9a0"/>`).join('')}
${water(206)}
<path d="M0 300q100-30 240-20 120 10 200 50l-60 70h-380z" fill="#05090c"/>
<path d="M500 400l20-120 100-30 120 30 20 120z" fill="#0a1014"/><path d="M500 280l120-60 140 60" fill="#070b0e"/><rect x="600" y="300" width="40" height="70" fill="#ffcf8a" opacity=".8" class="lamp"/>${glow(620,335,110,'sod','lamp')}
${[...Array(5)].map((_,i)=>person(120+i*40,330-i*4,.9,'#0b1116')).join('')}
${fog(200,110,.55)}${snow}`,

desk:()=>`<rect width="800" height="400" fill="#05080a"/>
<rect x="150" y="30" width="500" height="230" fill="url(#skyN)"/><rect x="150" y="190" width="500" height="70" fill="url(#sea)"/>${water(190)}
${[...Array(11)].map((_,i)=>person(185+i*44,236+i%2*3,1.1,'#020405')).join('')}
<path d="M150 30h500v230h-500z" fill="none" stroke="#0c1216" stroke-width="12"/><path d="M400 30v230" stroke="#0c1216" stroke-width="7"/>
<rect x="0" y="300" width="800" height="100" fill="#0b0f12"/>${laptop(420,300,1.2,'#e8f3fa')}${glow(420,265,120,'cold')}
<path d="M650 300l20-70h30l20 70z" fill="#141a1e"/>${glow(685,230,90,'sod','lamp')}`,

flood:()=>`<rect width="800" height="400" fill="#05080a"/>
<rect x="210" y="40" width="380" height="240" fill="url(#sea)"/>${water(60,'#7fe0cf')}
${[[300,140],[480,200],[380,240]].map(([x,y])=>`<path d="M${x} ${y}q20-10 40 0q-20 10-40 0zM${x+40} ${y}l10-6v12z" fill="#0f1a1f"/>`).join('')}
<path d="M210 40h380v240h-380z" fill="none" stroke="#16212a" stroke-width="10"/>
<rect x="0" y="300" width="800" height="100" fill="#0b1217"/><rect x="300" y="290" width="200" height="12" fill="#1a242b"/>${glow(400,160,180,'grn')}`,

white:()=>`<rect width="800" height="400" fill="#05080a"/>${glow(400,200,420,'cold')}
<path d="M180 330l40-280h360l40 280z" fill="#0a1218"/><path d="M200 320l36-256h328l36 256z" fill="#f4f8fb"/>
<rect x="250" y="80" width="300" height="10" fill="#9aa6ad" class="blink"/>`,

harbour:()=>`${sky('skyD')}<rect x="0" y="230" width="800" height="170" fill="#3b4950"/>${water(236,'#dfe8ee')}
<path d="M80 260h420l-20 30h-380z" fill="#1d262b"/><rect x="170" y="220" width="240" height="40" fill="#e9eef1"/><rect x="210" y="200" width="140" height="22" fill="#e9eef1"/><rect x="300" y="182" width="16" height="20" fill="#a83232"/>
${[...Array(10)].map((_,i)=>`<rect x="${185+i*22}" y="232" width="10" height="6" fill="#22313a"/>`).join('')}
<path d="M560 400l10-140h200l20 140z" fill="#1b2328"/><path d="M560 260l110-40 120 40z" fill="#2a0f0f"/>
${[[620,120],[660,100],[700,140]].map(([x,y])=>`<path d="M${x} ${y}q8-8 16 0q8-8 16 0" stroke="#e9eef1" stroke-width="2" fill="none"/>`).join('')}
${fog(200,140,1.1)}`,

road:()=>`${sky()}<path d="M0 260q200-20 400-10t400 10v140h-800z" fill="#0c1419"/>
${[30,90,150,640,700,760,520].map((x,i)=>pine(x,262,60+(i%3)*20)).join('')}
<polygon points="340,400 460,400 410,262 390,262" fill="#141d22"/>
<polygon points="398,400 402,400 401,262 399,262" fill="#cfd8de" opacity=".3"/>
${glow(380,330,90,'sod','lamp')}${glow(420,330,90,'sod','lamp')}
<path d="M330 400q70-60 140 0" fill="#05090c"/><rect x="356" y="350" width="88" height="40" rx="8" fill="#070b0e"/>
${fog(220,120,1)}${snow}`,

pit:()=>`${sky('skyD')}<rect x="0" y="200" width="800" height="200" fill="#c9d3d8"/>
<ellipse cx="400" cy="300" rx="300" ry="80" fill="#2a1d18"/><ellipse cx="400" cy="312" rx="230" ry="58" fill="#140d0b"/><ellipse cx="400" cy="325" rx="150" ry="34" fill="#050302"/>
${[[60,190],[130,182],[640,186],[715,192]].map(([x,y])=>`<path d="M${x} ${y}h50v-26l-25-16-25 16z" fill="#7a1e17"/><rect x="${x+20}" y="${y-18}" width="10" height="10" fill="#ffcf8a" opacity=".7"/>`).join('')}
<path d="M560 200v-70h14v70z" fill="#3a2a22"/><path d="M548 132h38l-19-24z" fill="#3a2a22"/>
${fog(180,120,.9)}${snow}`,

pool:()=>`<rect width="800" height="400" fill="#040606"/>
${[0,1,2,3].map(i=>`<path d="M${40+i*60} 400V${120+i*20}q${360-i*60} ${-120+i*25} ${720-i*120} 0V400" stroke="#1a120c" stroke-width="${16-i*3}" fill="none"/>`).join('')}
<ellipse cx="400" cy="320" rx="260" ry="50" fill="#0c3a33"/>${glow(400,320,260,'cu')}
<path d="M330 322q70-14 140 0q-70 10-140 0z" fill="#2b2420" opacity=".85"/><circle cx="470" cy="318" r="9" fill="#d8c8b4" opacity=".7"/>
${water(300,'#7fe0cf')}<rect x="388" y="120" width="24" height="100" fill="#1c1410"/><rect x="380" y="214" width="40" height="10" fill="#1c1410"/>`,

queen:()=>`<rect width="800" height="400" fill="#020405"/>
${[...Array(14)].map((_,i)=>{const x=40+i*55,h=120+((i*53)%140);return `<path d="M${x} 400l${18} ${-h}l${18} ${h}z" fill="#3fd0b4" opacity="${.12+((i*29)%30)/100}"/>`}).join('')}
${[...Array(10)].map((_,i)=>{const x=70+i*72,h=80+((i*41)%100);return `<path d="M${x} 0l${16} ${h}l${16} ${-h}z" fill="#3fd0b4" opacity="${.1+((i*31)%25)/100}"/>`}).join('')}
${glow(400,210,240,'cu','lamp')}
<path d="M400 90q-26 0-30 36l-40 230h140l-40-230q-4-36-30-36z" fill="#bff5ea" opacity=".55" filter="url(#soft)"/>
<circle cx="400" cy="102" r="16" fill="#e8fff9" opacity=".7"/>
<path d="M120 400q120-46 280-40t280 40z" fill="#000"/><path d="M190 400q100-30 210-26t210 26" fill="none" stroke="#1d1410" stroke-width="10" class="breathe"/>${glow(400,392,120,'sod','breathe')}
<text x="560" y="372" font-family="IM Fell English,serif" font-style="italic" font-size="15" fill="#cfd8de" opacity=".35">NONDUM</text>
${head(250,350,1.2)}`,

whole:()=>`<rect width="800" height="400" fill="#04070a"/>
${[...Array(16)].map((_,r)=>`<text x="${30+(r%3)*6}" y="${30+r*23}" font-family="IM Fell English,serif" font-style="italic" font-size="17" fill="#cfd8de" opacity="${.15+((r*37)%60)/100}">It will take longer than you have. It will take longer than you have. It will take longer than you have.</text>`).join('')}
${glow(400,200,260,'red')}`
};

const SNOW=[],FOG=['lane','boat','house','island','shore','dawn','harbour'];
window.ART={defs:D,photo(key,src){
  return `<g filter="url(#warp)"><image href="${src}" width="800" height="400" preserveAspectRatio="xMidYMid slice"${key==='wall'?' class="pulse"':''}/>${FOG.includes(key)?fog(220,140,.5):''}${SNOW.includes(key)?snow:''}</g><rect width="800" height="400" fill="#fff" filter="url(#grain)"/><rect width="800" height="400" fill="url(#vig)"/>`;
},draw(key){
  const f=A[key]||A.lane; const body=key==='dawn'?A.lane(true):f();
  return `<g filter="url(#warp)">${body}</g><rect width="800" height="400" fill="#fff" filter="url(#grain)"/><rect width="800" height="400" fill="url(#vig)"/>`;
}};
})();
