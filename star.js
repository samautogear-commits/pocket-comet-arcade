let s,stars=[...Array(90)].map(()=>({x:Math.random()*800,y:Math.random()*500,z:Math.random()*2+.5}));
const game={id:'star',name:'Star Patrol',help:'Move with the mouse, your finger or the arrow keys. The ship shoots by itself.',
init(){s={x:400,y:430,hp:3,safe:1,shots:[],foes:[],bul:[],gifts:[],t:0,spawn:1,fire:0,power:1}},
update(d){s.t+=d;s.safe-=d;const [kx,ky]=A.dir();if(kx||ky){A.p.used=false;s.x+=kx*420*d;s.y+=ky*420*d}else if(A.p.used){s.x+=(A.p.x-s.x)*Math.min(1,d*12);s.y+=(A.p.y-20-s.y)*Math.min(1,d*12)}
s.x=Math.max(20,Math.min(780,s.x));s.y=Math.max(60,Math.min(480,s.y));
for(const q of stars){q.y+=q.z*70*d;if(q.y>500){q.y=0;q.x=Math.random()*800}}
if((s.fire-=d)<0){s.fire=.17;for(let i=0;i<s.power;i++){const o=i-(s.power-1)/2;s.shots.push({x:s.x+o*12,y:s.y-18,vx:o*60})}A.beep(700,.05,'square',.012,350)}
if((s.spawn-=d)<0){s.spawn=Math.max(.28,1.1-s.t*.012);const big=Math.random()<Math.min(.3,s.t*.005);s.foes.push({x:A.rnd(40,760),y:-30,r:big?30:17,hp:big?9:2,big,v:A.rnd(70,120)+s.t*.8,w:A.rnd(0,6),f:A.rnd(1,2)})}
for(const b of s.shots){b.y-=640*d;b.x+=b.vx*d}
for(const f of s.foes){f.y+=f.v*d*(f.big?.6:1);f.w+=d*2;f.x+=Math.sin(f.w)*60*d;if((f.f-=d)<0&&f.y>0&&f.y<360){f.f=f.big?1.1:2.4;const a=Math.atan2(s.y-f.y,s.x-f.x);s.bul.push({x:f.x,y:f.y,vx:Math.cos(a)*210,vy:Math.sin(a)*210})}
for(const b of s.shots)if(!b.gone&&Math.hypot(b.x-f.x,b.y-f.y)<f.r+4){b.gone=1;f.hp--;if(f.hp===0){A.score+=f.big?50:10;A.burst(f.x,f.y,'#ff9f43',f.big?34:14);A.beep(180,.2,'sawtooth',.04,50);if(Math.random()<(f.big?.6:.07))s.gifts.push({x:f.x,y:f.y})}}
if(f.hp>0&&Math.hypot(f.x-s.x,f.y-s.y)<f.r+12){f.hp=0;hit()}}
for(const b of s.bul){b.x+=b.vx*d;b.y+=b.vy*d;if(Math.hypot(b.x-s.x,b.y-s.y)<14){b.gone=1;hit()}}
for(const p of s.gifts){p.y+=90*d;if(Math.hypot(p.x-s.x,p.y-s.y)<30){p.gone=1;if(s.power<5)s.power++;else s.hp=Math.min(5,s.hp+1);A.score+=25;A.beep(500,.2,'sine',.08,1100)}}
s.shots=s.shots.filter(b=>!b.gone&&b.y>-10);s.foes=s.foes.filter(f=>f.hp>0&&f.y<540);s.bul=s.bul.filter(b=>!b.gone&&b.x>-9&&b.x<809&&b.y<510&&b.y>-9);s.gifts=s.gifts.filter(p=>!p.gone&&p.y<520)},
draw(g){g.fillStyle='#070a1c';g.fillRect(-9,-9,820,520);for(const q of stars){g.fillStyle=`rgba(200,220,255,${q.z/2.6})`;g.fillRect(q.x,q.y,q.z,q.z*2)}
g.fillStyle='#7dffb0';for(const b of s.shots)g.fillRect(b.x-2,b.y-8,4,14);
for(const f of s.foes){g.fillStyle=f.big?'#b04cff':'#ff5470';g.beginPath();g.moveTo(f.x,f.y+f.r);g.lineTo(f.x-f.r,f.y-f.r*.7);g.lineTo(f.x,f.y-f.r*.2);g.lineTo(f.x+f.r,f.y-f.r*.7);g.fill();g.fillStyle='#fff';g.fillRect(f.x-3,f.y-2,6,6)}
g.fillStyle='#ffd166';for(const b of s.bul){g.beginPath();g.arc(b.x,b.y,5,0,7);g.fill()}
for(const p of s.gifts){g.fillStyle='#4de1ff';g.beginPath();g.arc(p.x,p.y,13,0,7);g.fill();A.text('+',p.x,p.y+7,22,'#023','center')}
if(s.safe<0||Math.floor(s.t*12)%2){g.fillStyle='#ff9f43';g.fillRect(s.x-4,s.y+12,8,A.rnd(8,18));g.fillStyle='#8fd3ff';g.beginPath();g.moveTo(s.x,s.y-22);g.lineTo(s.x-18,s.y+15);g.lineTo(s.x,s.y+7);g.lineTo(s.x+18,s.y+15);g.fill()}
A.text('♥'.repeat(Math.max(0,s.hp)),786,32,26,'#ff5470','right')}};
function hit(){if(s.safe>0)return;s.hp--;s.safe=1.6;s.power=Math.max(1,s.power-1);A.shake=10;A.burst(s.x,s.y,'#8fd3ff',24);A.beep(120,.3,'sawtooth',.07,40);if(s.hp<=0)A.over()}
A.go();
