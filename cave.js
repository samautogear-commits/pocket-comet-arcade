let s;
const game={id:'cave',name:'Bat Cave',help:'Hold the mouse, your finger or Space to fly up. Let go to fall. Stay away from the rock.',
init(){s={y:240,v:0,x:0,t:0,w:[],go:0,gem:[]};let c=250;for(let i=0;i<46;i++)s.w.push({c,g:190});s.c=250;s.cv=0},
update(d){s.t+=d;const v=230+Math.min(260,s.t*5),up=A.p.down||A.keys[' ']||A.keys.arrowup||A.keys.w;s.v+=(up?-900:820)*d;s.v=Math.max(-330,Math.min(360,s.v));if(s.t<1&&!up)s.v=0;s.y+=s.v*d;s.x+=v*d;s.go+=v*d;A.score+=d*10;
while(s.go>=20){s.go-=20;s.w.shift();s.cv+=A.rnd(-3,3);s.cv*=.94;const g=Math.max(105,190-s.t*1.5);s.c+=s.cv;if(s.c<g/2+45){s.c=g/2+45;s.cv=2}if(s.c>455-g/2){s.c=455-g/2;s.cv=-2}s.w.push({c:s.c,g});for(const q of s.gem)q.i--;if(Math.random()<.05)s.gem.push({i:45,y:s.c+A.rnd(-.3,.3)*g})}
s.gem=s.gem.filter(q=>{if(q.i<-1)return false;if(Math.abs(q.i*20-s.go-180)<24&&Math.abs(q.y-s.y)<30){A.score+=15;A.beep(700,.1,'sine',.07,1200);A.burst(180,q.y,'#4de1ff',10);return false}return true});
for(const i of [8,9]){const w=s.w[i];if(s.y-11<w.c-w.g/2||s.y+11>w.c+w.g/2){A.shake=12;A.burst(180,s.y,'#c77dff',30);A.over();return}}},
draw(g){g.fillStyle='#2b1d3f';g.fillRect(-9,-9,820,520);g.fillStyle='#38264f';for(let i=0;i<9;i++){const x=i*120-(s.x*.3%120);g.beginPath();g.moveTo(x-40,500);g.lineTo(x+20,300+i%3*30);g.lineTo(x+80,500);g.fill()}
for(const up of [1,0]){g.fillStyle='#120b1c';g.beginPath();g.moveTo(-20,up?-20:520);s.w.forEach((w,i)=>g.lineTo(i*20-s.go,up?w.c-w.g/2:w.c+w.g/2));g.lineTo(920,up?-20:520);g.fill();g.strokeStyle='#7b5ba6';g.lineWidth=4;g.beginPath();s.w.forEach((w,i)=>g.lineTo(i*20-s.go,up?w.c-w.g/2:w.c+w.g/2));g.stroke()}
g.fillStyle='#4de1ff';for(const q of s.gem){const x=q.i*20-s.go;g.beginPath();g.moveTo(x,q.y-12);g.lineTo(x+9,q.y);g.lineTo(x,q.y+12);g.lineTo(x-9,q.y);g.fill()}
const f=Math.sin(s.t*18)*15;g.fillStyle='#c77dff';g.beginPath();g.moveTo(180,s.y+9);g.lineTo(150,s.y-f);g.lineTo(170,s.y-6);g.lineTo(190,s.y-6);g.lineTo(210,s.y-f);g.fill();g.beginPath();g.arc(180,s.y,11,0,7);g.fill();g.fillStyle='#fff';g.fillRect(182,s.y-5,4,5);g.fillRect(175,s.y-5,4,5)}};
A.go();
