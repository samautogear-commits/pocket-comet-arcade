let s;const PC=['#ff5470','#ffd166','#4de1ff','#7dff8a','#c77dff','#ff9f43'];
const game={id:'pairs',name:'Twin Cards',help:'Turn over two cards. Find all the twins before the time runs out.',
init(){s={time:60,lv:0,open:[],wait:0};deal()},
click(x,y){if(s.wait>0)return;const i=s.c.findIndex(c=>x>c.x&&x<c.x+86&&y>c.y&&y<c.y+100);if(i<0||s.c[i].up||s.c[i].got)return;s.c[i].up=true;s.open.push(i);A.beep(420,.06,'sine',.06,520);
if(s.open.length===2){const [a,b]=s.open.map(k=>s.c[k]);if(a.k===b.k){a.got=b.got=true;s.open=[];A.score+=20;A.beep(500,.25,'sine',.08,1100);for(const c of [a,b])A.burst(c.x+43,c.y+50,PC[c.k%6],12);if(s.c.every(c=>c.got)){A.score+=50;s.time+=35;s.wait=.8}}else s.wait=.75}},
update(d){s.time-=d;if(s.time<=0){s.time=0;A.over();return}for(const c of s.c)c.f+=((c.up||c.got?1:0)-c.f)*Math.min(1,d*14);if(s.wait>0&&(s.wait-=d)<=0){if(s.open.length){for(const i of s.open)s.c[i].up=false;s.open=[]}else deal()}},
draw(g){g.fillStyle='#1d3b3a';g.fillRect(-9,-9,820,520);for(const c of s.c){const w=Math.abs(c.f-.5)*2*86;g.globalAlpha=c.got?.45:1;g.fillStyle=c.f>.5?'#f6f1e3':'#8c2f45';g.beginPath();g.roundRect(c.x+43-w/2,c.y,w,100,Math.min(9,w/2));g.fill();
if(c.f>.8)shape(g,c.k,c.x+43,c.y+50);else if(c.f<.2){g.fillStyle='#b5506a';for(let i=0;i<3;i++)g.fillRect(c.x+20+i*18,c.y+16,8,68)}g.globalAlpha=1}
A.text('Time '+Math.ceil(s.time),786,30,22,s.time<11?'#ff5470':'#fff','right');A.text('Round '+s.lv,400,30,22,'#fff','center')}};
function shape(g,k,x,y){g.fillStyle=PC[k%6];g.strokeStyle='#222';g.lineWidth=3;g.beginPath();if(k<6)g.arc(x,y,26,0,7);else for(let i=0;i<10;i++){const a=i*.628-1.571,r=i%2?13:30;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill();g.stroke();A.text(String(k%6+1),x,y+8,22,'#222','center')}
function deal(){s.lv++;const n=Math.min(12,4+s.lv*2),v=[...Array(12).keys()].sort(()=>Math.random()-.5).slice(0,n),k=[...v,...v];for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}
const cols=Math.ceil(k.length/(k.length>16?3:2)),rows=Math.ceil(k.length/cols);s.c=k.map((q,i)=>({k:q,x:400-cols*47+i%cols*94+4,y:270-rows*55+Math.floor(i/cols)*110+5,up:false,got:false,f:0}));s.open=[];s.wait=0}
A.go();
