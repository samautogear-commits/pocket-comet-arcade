let s;const rocks=[[190,130,34],[610,120,40],[400,265,44],[180,385,40],[630,380,34]];
const game={id:'zombie',name:'Zombie Night',help:'Move with the arrow keys or W A S D. On a phone, hold your finger where you want to go. You shoot by yourself.',
init(){s={x:400,y:180,hp:100,z:[],shots:[],gifts:[],wave:0,left:0,spawn:0,rest:1,fire:0,gun:1,rate:.34,a:0,note:2,t:0}},
update(d){s.t+=d;s.note-=d;let [mx,my]=A.dir();if(!mx&&!my&&A.p.down){const dx=A.p.x-s.x,dy=A.p.y-s.y;if(Math.hypot(dx,dy)>8){mx=dx;my=dy}}
const l=Math.hypot(mx,my);if(l){s.x+=mx/l*190*d;s.y+=my/l*190*d}s.x=Math.max(16,Math.min(784,s.x));s.y=Math.max(16,Math.min(484,s.y));push(s,13);
if(s.left===0&&!s.z.length){if((s.rest-=d)<0){s.wave++;s.left=5+s.wave*4;s.rest=2.5;s.note=2;A.beep(220,.4,'triangle',.08,440)}}
else if(s.left>0&&(s.spawn-=d)<0){s.spawn=Math.max(.15,.9-s.wave*.07);s.left--;const e=Math.floor(A.rnd(0,4)),q=Math.random(),big=s.wave>2&&Math.random()<.14,fast=!big&&s.wave>1&&Math.random()<.25;
s.z.push({x:e<2?q*800:e===2?-20:820,y:e<2?(e?520:-20):q*500,r:big?22:13,hp:big?9+s.wave:fast?1:2+Math.floor(s.wave/3),v:big?40:fast?115:55+s.wave*3,big,fast,w:A.rnd(0,6)})}
let n=null,nd=1e9;for(const z of s.z){const q=Math.hypot(z.x-s.x,z.y-s.y);if(q<nd){nd=q;n=z}}
if(n)s.a=Math.atan2(n.y-s.y,n.x-s.x);
if((s.fire-=d)<0&&n&&nd<330){s.fire=s.rate;for(let i=0;i<s.gun;i++){const a=s.a+(i-(s.gun-1)/2)*.16;s.shots.push({x:s.x+Math.cos(a)*18,y:s.y+Math.sin(a)*18,vx:Math.cos(a)*560,vy:Math.sin(a)*560,t:.75})}A.beep(240,.06,'square',.03,90)}
for(const b of s.shots){b.x+=b.vx*d;b.y+=b.vy*d;b.t-=d;if(rocks.some(r=>Math.hypot(b.x-r[0],b.y-r[1])<r[2]))b.t=0}
for(const z of s.z){z.w+=d*6;const a=Math.atan2(s.y-z.y,s.x-z.x);z.x+=Math.cos(a)*z.v*d;z.y+=Math.sin(a)*z.v*d;push(z,z.r);
for(const o of s.z)if(o!==z){const q=Math.hypot(o.x-z.x,o.y-z.y)||1,m=o.r+z.r-q;if(m>0){z.x-=(o.x-z.x)/q*m*.4;z.y-=(o.y-z.y)/q*m*.4}}
for(const b of s.shots)if(b.t>0&&z.hp>0&&Math.hypot(b.x-z.x,b.y-z.y)<z.r+3){b.t=0;z.hp--;A.burst(b.x,b.y,'#7bc950',4,90);if(z.hp<=0){A.score+=z.big?40:10;A.burst(z.x,z.y,'#5a9e36',16);A.beep(110,.18,'sawtooth',.04,50);if(Math.random()<(z.big?1:.09))s.gifts.push({x:z.x,y:z.y,k:Math.floor(A.rnd(0,3)),t:10})}}
if(z.hp>0&&Math.hypot(z.x-s.x,z.y-s.y)<z.r+15){s.hp-=(z.big?34:18)*d;A.shake=3;if(s.hp<=0){A.burst(s.x,s.y,'#ff5470',40);A.over();return}}}
for(const p of s.gifts){p.t-=d;if(Math.hypot(p.x-s.x,p.y-s.y)<28){p.t=0;if(p.k===0)s.hp=Math.min(100,s.hp+35);else if(p.k===1)s.gun=Math.min(5,s.gun+1);else s.rate=Math.max(.11,s.rate*.85);A.beep(500,.2,'sine',.08,1000)}}
s.shots=s.shots.filter(b=>b.t>0);s.z=s.z.filter(z=>z.hp>0);s.gifts=s.gifts.filter(p=>p.t>0)},
draw(g){g.fillStyle='#1b2a22';g.fillRect(-9,-9,820,520);g.fillStyle='#213329';for(let i=0;i<8;i++)for(let j=i%2;j<6;j+=2)g.fillRect(i*100,j*100,100,100);
for(const r of rocks){g.fillStyle='#4a5160';g.beginPath();g.arc(r[0],r[1],r[2],0,7);g.fill();g.fillStyle='#626b7d';g.beginPath();g.arc(r[0]-6,r[1]-7,r[2]*.7,0,7);g.fill()}
for(const p of s.gifts){g.fillStyle=['#ff5470','#ffd166','#4de1ff'][p.k];g.fillRect(p.x-11,p.y-11,22,22);A.text('+»!'[p.k]==='»'?'x2':'+!!'[p.k],p.x,p.y+6,15,'#111','center')}
for(const z of s.z){const a=Math.atan2(s.y-z.y,s.x-z.x);g.save();g.translate(z.x,z.y);g.rotate(a+Math.sin(z.w)*.12);g.fillStyle=z.big?'#3f7a35':z.fast?'#a9c94a':'#6fae4c';g.fillRect(0,-z.r,z.r+8,5);g.fillRect(0,z.r-5,z.r+8,5);g.beginPath();g.arc(0,0,z.r,0,7);g.fill();g.fillStyle='#d22';g.fillRect(z.r*.4,-6,4,4);g.fillRect(z.r*.4,3,4,4);g.restore()}
g.fillStyle='#ffe08a';for(const b of s.shots)g.fillRect(b.x-3,b.y-3,6,6);
g.save();g.translate(s.x,s.y);g.rotate(s.a);g.fillStyle='#c9ccd6';g.fillRect(8,-3,18,6);g.fillStyle='#3d8bfd';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.fillStyle='#f2c79b';g.beginPath();g.arc(0,0,7,0,7);g.fill();g.restore();
const v=g.createRadialGradient(s.x,s.y,90,s.x,s.y,430);v.addColorStop(0,'#0000');v.addColorStop(1,'#000b');g.fillStyle=v;g.fillRect(-9,-9,820,520);
g.fillStyle='#400';g.fillRect(586,14,200,16);g.fillStyle='#ff5470';g.fillRect(586,14,Math.max(0,s.hp)*2,16);A.text('Wave '+Math.max(1,s.wave),400,30,22,'#fff','center');if(s.note>0&&s.wave)A.text('Wave '+s.wave,400,120,54,'#ffd166','center')}};
function push(o,r){for(const k of rocks){const q=Math.hypot(o.x-k[0],o.y-k[1])||1,m=k[2]+r-q;if(m>0){const x=(o.x-k[0])/q,y=(o.y-k[1])/q;o.x+=x*m-y*m*.9;o.y+=y*m+x*m*.9}}}
A.go();
