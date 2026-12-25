let s;
const game={id:'stack',name:'Sky Stack',help:'Tap, click or press Space to drop the block. Build as high as you can.',
init(){s={b:[{x:280,w:240}],m:null,cam:0,fall:[],good:0};fresh()},
press(){const m=s.m,t=s.b[s.b.length-1];if(!m)return;const l=Math.max(m.x,t.x),r=Math.min(m.x+m.w,t.x+t.w),y=s.b.length;
if(r-l<=2){s.fall.push({x:m.x,w:m.w,y,v:0});s.m=null;A.shake=8;A.over();return}
if(Math.abs(m.x-t.x)<6){s.good++;const w=s.good>=3?Math.min(240,t.w+14):t.w;s.b.push({x:t.x-(w-t.w)/2,w});A.score+=2;A.beep(500+s.good*70,.2,'sine',.08,900+s.good*70);A.burst(t.x+t.w/2,Y(y),'#fff',16)}
else{s.good=0;s.b.push({x:l,w:r-l});if(m.x<l)s.fall.push({x:m.x,w:l-m.x,y,v:0});else s.fall.push({x:r,w:m.x+m.w-r,y,v:0});A.score+=1;A.beep(260,.1,'square',.04,200)}fresh()},
update(d){if(s.m){s.m.x+=s.m.v*d;if(s.m.x<20){s.m.x=20;s.m.v=Math.abs(s.m.v)}if(s.m.x+s.m.w>780){s.m.x=780-s.m.w;s.m.v=-Math.abs(s.m.v)}}s.cam+=(Math.max(0,s.b.length-7)-s.cam)*Math.min(1,d*6);for(const f of s.fall){f.v+=30*d;f.y-=f.v*d}s.fall=s.fall.filter(f=>f.y>s.cam-5)},
draw(g){const h=Math.min(1,s.cam/40),q=g.createLinearGradient(0,0,0,500);q.addColorStop(0,`hsl(${215+h*40} 65% ${62-h*50}%)`);q.addColorStop(1,`hsl(${200+h*50} 70% ${82-h*55}%)`);g.fillStyle=q;g.fillRect(-9,-9,820,520);
if(s.cam<4){g.fillStyle='#4f8a3c';g.fillRect(-9,Y(0)+34,820,300)}
const bl=(x,y,w,i)=>{g.fillStyle=`hsl(${i*17%360} 70% 58%)`;g.fillRect(x,y,w,34);g.fillStyle='#fff4';g.fillRect(x,y,w,6);g.fillStyle='#0002';g.fillRect(x,y+28,w,6)};
s.b.forEach((b,i)=>{if(i>s.cam-4)bl(b.x,Y(i),b.w,i)});for(const f of s.fall)bl(f.x,Y(f.y),f.w,Math.round(f.y));if(s.m)bl(s.m.x,Y(s.b.length),s.m.w,s.b.length);if(s.good>1)A.text('Perfect x'+s.good,400,80,34,'#fff','center')}};
function Y(i){return 420-(i-s.cam)*34}
function fresh(){const t=s.b[s.b.length-1],n=s.b.length,v=Math.min(620,210+n*11);s.m=n%2?{x:20,w:t.w,v}:{x:780-t.w,w:t.w,v:-v}}
A.go();
