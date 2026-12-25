let s;
const game={id:'moles',name:'Mole Bop',help:'Click or tap the moles. Do not hit the bombs. You have 45 seconds.',
init(){s={time:45,h:[...Array(9)].map((_,i)=>({x:220+i%3*180,y:165+Math.floor(i/3)*135,k:0,t:0,f:0,hit:0})),n:.4,run:0}},
click(x,y){const h=s.h.find(h=>h.k&&!h.hit&&h.f>.35&&Math.abs(x-h.x)<55&&y>h.y-85&&y<h.y+22);if(!h){s.run=0;return}h.hit=.25;if(h.k===3){s.time-=5;s.run=0;A.shake=14;A.burst(h.x,h.y-30,'#ff9f43',34);A.beep(120,.4,'sawtooth',.08,30)}else{s.run++;A.score+=(h.k===2?30:10)+Math.min(10,s.run);A.burst(h.x,h.y-40,h.k===2?'#ffd166':'#c98f5a',14);A.beep(300,.1,'square',.05,120)}},
update(d){s.time-=d;if(s.time<=0){s.time=0;A.over();return}const p=1-s.time/45;if((s.n-=d)<0){s.n=A.rnd(.3,.75)-p*.25;const e=s.h.filter(h=>!h.k);if(e.length){const h=e[Math.floor(A.rnd(0,e.length))],q=Math.random();h.k=q<.2?3:q<.32?2:1;h.t=(h.k===2?.75:1.25)-p*.35;h.hit=0}}
for(const h of s.h)if(h.k){if(h.hit){if((h.hit-=d)<=0){h.k=0;h.f=0;h.hit=0}}else{h.t-=d;h.f+=((h.t>.15?1:0)-h.f)*Math.min(1,d*14);if(h.t<-.12){h.k=0;h.f=0}}}},
draw(g){g.fillStyle='#7ec850';g.fillRect(-9,-9,820,520);g.fillStyle='#74bb48';for(let i=0;i<9;i++)g.fillRect(i*100-(i%2)*20,-9,50,520);
for(const h of s.h){g.fillStyle='#4b2e1a';g.beginPath();g.ellipse(h.x,h.y+8,66,24,0,0,7);g.fill();if(h.k){g.save();g.beginPath();g.rect(h.x-80,h.y-120,160,130);g.clip();const y=h.y+70-h.f*105+(h.hit?14:0);
if(h.k===3){g.fillStyle='#222';g.beginPath();g.arc(h.x,y+8,34,0,7);g.fill();g.strokeStyle='#c9a227';g.lineWidth=5;g.beginPath();g.moveTo(h.x+8,y-24);g.lineTo(h.x+20,y-42);g.stroke();g.fillStyle='#ff5470';g.beginPath();g.arc(h.x+21,y-44,7,0,7);g.fill()}
else{g.fillStyle=h.k===2?'#ffd166':'#8a5a33';g.beginPath();g.roundRect(h.x-34,y-32,68,120,32);g.fill();g.fillStyle='#111';if(h.hit){A.text('x x',h.x,y+2,24,'#111','center')}else{g.fillRect(h.x-16,y-10,7,9);g.fillRect(h.x+9,y-10,7,9)}g.fillStyle='#ff9aa8';g.beginPath();g.arc(h.x,y+8,8,0,7);g.fill()}g.restore()}
g.fillStyle='#6a4326';g.beginPath();g.ellipse(h.x,h.y+18,68,16,0,0,3.142);g.fill()}
A.text('Time '+Math.ceil(s.time),786,30,22,'#fff','right');if(s.run>2)A.text(s.run+' in a row!',400,34,26,'#fff','center')}};
A.go();
