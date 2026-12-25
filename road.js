let s;const H=50;
const game={id:'road',name:'Hop Home',help:'Hop over the roads with the arrow keys. On a phone, tap above, below or beside the frog. Reach the pond.',
init(){s={lv:1,lives:3,held:[0,0],t:0,dead:0};road()},
hop(x,y){if(s.dead>0)return;s.x=Math.max(25,Math.min(775,s.x+x*H));s.r=Math.max(0,Math.min(9,s.r-y));s.a=Math.atan2(y,x);A.beep(300,.07,'square',.03,500);if(s.r>s.top){A.score+=5;s.top=s.r}if(s.r===9){A.score+=50;s.lv++;A.beep(500,.4,'sine',.08,1200);A.burst(s.x,25,'#7dff8a',30);road()}},
click(x,y){const dx=x-s.x,dy=y-(475-s.r*H);if(Math.abs(dx)>Math.abs(dy))game.hop(Math.sign(dx),0);else game.hop(0,Math.sign(dy)||-1)},
update(d){s.t+=d;const k=A.dir();if(k[0]!==s.held[0]||k[1]!==s.held[1]){s.held=k;if(k[1])game.hop(0,k[1]);else if(k[0])game.hop(k[0],0)}
for(const l of s.l)for(const c of l.c){c.x+=l.v*d;if(l.v>0&&c.x>860)c.x-=l.span;if(l.v<0&&c.x<-60-l.w)c.x+=l.span}
if(s.dead>0){if((s.dead-=d)<=0){if(s.lives<=0)A.over();else{s.r=0;s.x=425}}return}
const l=s.l.find(l=>l.r===s.r);if(l&&l.c.some(c=>s.x+14>c.x&&s.x-14<c.x+l.w)){s.lives--;s.dead=.8;A.shake=10;A.burst(s.x,475-s.r*H,'#7dd957',26);A.beep(160,.3,'sawtooth',.06,50)}},
draw(g){for(let r=0;r<10;r++){const y=450-r*H;g.fillStyle=r===9?'#3a86c8':r===0||r===5?'#5c9e46':'#3b3f4a';g.fillRect(-9,y,820,H);if(r&&r<9&&r!==5&&r!==4){g.fillStyle='#d9d9d9';for(let i=0;i<10;i++)g.fillRect(i*84+10,y-2,36,3)}}
g.fillStyle='#4caf6d';for(let i=0;i<8;i++){g.beginPath();g.arc(50+i*100,25,19,.4,6);g.lineTo(50+i*100,25);g.fill()}
for(const l of s.l)for(const c of l.c){const y=455-l.r*H;g.fillStyle=c.k;g.beginPath();g.roundRect(c.x,y+3,l.w,34,8);g.fill();g.fillStyle='#bfe3ff';const f=l.v>0?c.x+l.w-26:c.x+14;g.fillRect(f,y+8,11,24);g.fillStyle='#ffe08a';const q=l.v>0?c.x+l.w-5:c.x;g.fillRect(q,y+7,5,7);g.fillRect(q,y+26,5,7)}
if(!(s.dead>0)){g.save();g.translate(s.x,475-s.r*H);g.rotate(s.a);g.fillStyle='#3f9a2f';for(const o of [-14,14]){g.fillRect(-16,o-4,14,8);g.fillRect(4,o-4,12,8)}g.fillStyle='#7dd957';g.beginPath();g.ellipse(0,0,17,13,0,0,7);g.fill();g.fillStyle='#fff';for(const o of [-7,7]){g.beginPath();g.arc(11,o,5,0,7);g.fill()}g.fillStyle='#111';g.fillRect(12,-9,3,4);g.fillRect(12,5,3,4);g.restore()}
A.text('Level '+s.lv,400,30,20,'#fff','center');A.text('♥'.repeat(s.lives),786,30,24,'#ff5470','right')}};
function road(){s.x=425;s.r=0;s.top=0;s.a=-1.571;s.l=[];for(const r of [1,2,3,4,6,7,8]){const w=r%3===0?120:70,n=Math.min(5,2+Math.floor((s.lv+r%2)/2)),gap=Math.max(w+110,1000/n),v=(r%2?1:-1)*(70+r*9+s.lv*14+A.rnd(0,30));s.l.push({r,w,v,span:gap*n,c:[...Array(n)].map((_,i)=>({x:i*gap+A.rnd(0,30)-60,k:['#e4572e','#f2c14e','#76b5e0','#c08be0'][Math.floor(A.rnd(0,4))]}))})}}
A.go();
