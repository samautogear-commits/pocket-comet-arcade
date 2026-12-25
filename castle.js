let s;const G=400;
const game={id:'castle',name:'Castle Run',help:'Tap, click or press Space to jump. Do it again in the air to jump twice.',
init(){s={y:G,vy:0,j:0,v:290,t:0,x:0,ob:[],co:[],next:500,run:0}},
press(){if(s.j<2){s.vy=s.j?-590:-660;s.j++;A.beep(300,.14,'square',.03,600)}},
update(d){s.t+=d;s.v=290+Math.min(330,s.t*6);const m=s.v*d;s.x+=m;s.run+=d*s.v/28;A.score+=d*10;s.vy+=1850*d;s.y+=s.vy*d;if(s.y>=G){s.y=G;s.vy=0;s.j=0}
if((s.next-=m)<0){const k=Math.random(),bat=s.t>12&&k<.28,wide=!bat&&s.t>8&&k>.7;s.ob.push(bat?{x:860,y:G-A.rnd(62,120),w:34,h:22,bat}:{x:860,y:G-(wide?30:44),w:wide?82:30,h:wide?30:44,wide});
s.next=s.v*A.rnd(.95,1.6);if(Math.random()<.65){const h=A.rnd(60,150);for(let i=0;i<4;i++)s.co.push({x:860+s.next*.5+i*34,y:G-h})}}
for(const o of s.ob){o.x-=m*(o.bat?1.15:1);if(o.x<152&&o.x+o.w>126&&s.y>o.y+5&&s.y-46<o.y+o.h-5){A.shake=12;A.burst(140,s.y-24,'#ff5470',30);A.over();return}}
for(const c of s.co){c.x-=m;if(Math.abs(c.x-140)<28&&Math.abs(c.y-(s.y-24))<38){c.x=-99;A.score+=5;A.beep(900,.08,'sine',.06,1300)}}
s.ob=s.ob.filter(o=>o.x>-100);s.co=s.co.filter(c=>c.x>-50)},
draw(g){const q=g.createLinearGradient(0,0,0,500);q.addColorStop(0,'#241a3d');q.addColorStop(1,'#5b3a5e');g.fillStyle=q;g.fillRect(-9,-9,820,520);g.fillStyle='#ffe9b8';g.beginPath();g.arc(640,90,36,0,7);g.fill();
g.fillStyle='#1c1430';for(let i=-1;i<6;i++){const x=i*180-(s.x*.2%180);g.fillRect(x,190,80,220);for(let k=0;k<3;k++)g.fillRect(x+k*32,174,16,20);g.fillStyle='#ffb84d';g.fillRect(x+34,240,12,22);g.fillStyle='#1c1430';g.fillRect(x+80,290,100,120)}
g.fillStyle='#4b4458';g.fillRect(-9,G,820,110);g.fillStyle='#383244';for(let r=0;r<3;r++)for(let i=-1;i<14;i++)g.fillRect(i*66-((s.x+r*33)%66),G+6+r*34,62,30);
for(const c of s.co){g.fillStyle='#ffd166';g.beginPath();g.ellipse(c.x,c.y,9*Math.abs(Math.cos(s.t*5))+2,11,0,0,7);g.fill()}
for(const o of s.ob){if(o.bat){const f=Math.sin(s.t*22)*12;g.fillStyle='#0c0816';g.beginPath();g.moveTo(o.x+17,o.y+16);g.lineTo(o.x-8,o.y+f);g.lineTo(o.x+10,o.y+6);g.lineTo(o.x+24,o.y+6);g.lineTo(o.x+42,o.y+f);g.fill();g.fillStyle='#f33';g.fillRect(o.x+12,o.y+8,3,3);g.fillRect(o.x+19,o.y+8,3,3)}
else if(o.wide){g.fillStyle='#cfd3de';for(let i=0;i<4;i++){g.beginPath();g.moveTo(o.x+i*20,G);g.lineTo(o.x+10+i*20,o.y);g.lineTo(o.x+20+i*20,G);g.fill()}}
else{g.fillStyle='#8a5a33';g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle='#c9a227';g.fillRect(o.x,o.y+8,o.w,4);g.fillRect(o.x,o.y+32,o.w,4)}}
const y=s.y,l=s.j?6:Math.sin(s.run)*9;g.fillStyle='#8d98b3';g.fillRect(132+l,y-14,7,14);g.fillRect(141-l,y-14,7,14);g.fillStyle='#b9c4dd';g.fillRect(127,y-36,26,24);g.fillStyle='#d64550';g.fillRect(114,y-35+Math.sin(s.t*12)*2,14,20);g.fillStyle='#dfe6f5';g.fillRect(130,y-52,21,18);g.fillStyle='#111';g.fillRect(140,y-46,11,4)}};
A.go();
