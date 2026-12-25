let s;const RC=['#ff5470','#ff9f43','#ffd166','#7dff8a','#4de1ff','#c77dff'];
const game={id:'bricks',name:'Brick Smash',help:'Move the bat with the mouse, your finger or the arrow keys. Break every brick.',
init(){s={x:400,w:120,balls:[],lives:3,level:0,br:[],gifts:[],wide:0};next()},
update(d){const k=A.dir()[0];if(k){A.p.used=false;s.x+=k*620*d}else if(A.p.used)s.x+=(A.p.x-s.x)*Math.min(1,d*20);s.wide-=d;s.w=s.wide>0?190:120;s.x=Math.max(s.w/2,Math.min(800-s.w/2,s.x));
for(const b of s.balls){for(let n=0;n<3;n++){b.x+=b.vx*d/3;b.y+=b.vy*d/3;if(b.x<8){b.x=8;b.vx=Math.abs(b.vx)}if(b.x>792){b.x=792;b.vx=-Math.abs(b.vx)}if(b.y<48){b.y=48;b.vy=Math.abs(b.vy)}
if(b.vy>0&&b.y>452&&b.y<472&&Math.abs(b.x-s.x)<s.w/2+8){const v=Math.min(620,Math.hypot(b.vx,b.vy)*1.015),a=(b.x-s.x)/(s.w/2)*1.05;b.vx=Math.sin(a)*v;b.vy=-Math.cos(a)*v;b.y=452;A.beep(260,.06,'square',.03,340)}
for(const q of s.br)if(q.hp>0&&b.x>q.x-7&&b.x<q.x+q.w+7&&b.y>q.y-7&&b.y<q.y+29){const ox=Math.min(b.x-q.x+7,q.x+q.w+7-b.x),oy=Math.min(b.y-q.y+7,q.y+29-b.y);if(ox<oy)b.vx=b.x<q.x+q.w/2?-Math.abs(b.vx):Math.abs(b.vx);else b.vy=b.y<q.y+11?-Math.abs(b.vy):Math.abs(b.vy);
q.hp--;A.beep(500,.07,'square',.03,800);if(!q.hp){A.score+=10*s.level;A.burst(q.x+q.w/2,q.y+11,q.c,10);if(Math.random()<.1)s.gifts.push({x:q.x+q.w/2,y:q.y,k:Math.random()<.5})}break}}}
for(const p of s.gifts){p.y+=130*d;if(p.y>445&&p.y<480&&Math.abs(p.x-s.x)<s.w/2+12){p.y=999;A.beep(500,.2,'sine',.08,1100);if(p.k)s.wide=12;else{const b=s.balls[0];if(b)s.balls.push({x:b.x,y:b.y,vx:-b.vx||120,vy:-Math.abs(b.vy)})}}}
s.gifts=s.gifts.filter(p=>p.y<510);s.balls=s.balls.filter(b=>b.y<515);s.br=s.br.filter(q=>q.hp>0);
if(!s.br.length)next();else if(!s.balls.length){s.lives--;A.shake=8;A.beep(200,.3,'sawtooth',.05,60);if(s.lives<=0)A.over();else serve()}},
draw(g){g.fillStyle='#141a33';g.fillRect(-9,-9,820,520);g.fillStyle='#2a335c';g.fillRect(-9,38,820,3);for(const q of s.br){g.fillStyle=q.hp>1?'#aeb6cf':q.c;g.fillRect(q.x,q.y,q.w,22);g.fillStyle='#fff3';g.fillRect(q.x,q.y,q.w,5)}
for(const p of s.gifts){g.fillStyle=p.k?'#ffd166':'#4de1ff';g.beginPath();g.arc(p.x,p.y,13,0,7);g.fill();A.text(p.k?'↔':'2',p.x,p.y+6,17,'#111','center')}
g.fillStyle='#ffd166';g.beginPath();g.roundRect(s.x-s.w/2,460,s.w,14,7);g.fill();g.fillStyle='#fff';for(const b of s.balls){g.beginPath();g.arc(b.x,b.y,8,0,7);g.fill()}
A.text('Level '+s.level,400,28,20,'#fff','center');A.text('♥'.repeat(s.lives),786,30,24,'#ff5470','right')}};
function serve(){const v=300+s.level*25;s.balls=[{x:s.x,y:440,vx:A.rnd(-.4,.4)*v,vy:-v*.92}];s.gifts=[]}
function next(){s.level++;s.br=[];const rows=Math.min(8,3+s.level);for(let r=0;r<rows;r++)for(let c=0;c<10;c++){if(s.level%3===2&&(r+c)%3===0||s.level%3===0&&Math.abs(c-4.5)<r%4-1)continue;s.br.push({x:22+c*76,y:66+r*27,w:72,hp:s.level>1&&r===0?2:1,c:RC[r%6]})}serve()}
A.go();
