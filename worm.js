const Q=25,GW=32,GH=20;let s;
const game={id:'worm',name:'Hungry Worm',help:'Steer with the arrow keys. On a phone, tap the side you want to turn to. Eat apples. Do not bite yourself.',
init(){s={b:[[10,10],[9,10],[8,10]],d:[1,0],q:[],t:0,food:[20,10],held:[0,0],grow:0}},
turn(x,y){const l=s.q[s.q.length-1]||s.d;if((x||y)&&l[0]*x+l[1]*y===0&&s.q.length<2)s.q.push([x,y])},
click(x,y){const h=s.b[0],l=s.q[s.q.length-1]||s.d;if(l[0])game.turn(0,y>h[1]*Q+Q/2?1:-1);else game.turn(x>h[0]*Q+Q/2?1:-1,0)},
update(d){const k=A.dir();if(k[0]!==s.held[0]||k[1]!==s.held[1]){s.held=k;if(k[0]&&!k[1]||k[1]&&!k[0])game.turn(...k);else if(k[0])game.turn(...((s.q[0]||s.d)[0]?[0,k[1]]:[k[0],0]))}
if((s.t+=d)<Math.max(.06,.13-s.b.length*.0012))return;s.t=0;if(s.q.length)s.d=s.q.shift();const h=[s.b[0][0]+s.d[0],s.b[0][1]+s.d[1]];
if(s.grow)s.grow--;else s.b.pop();
if(h[0]<0||h[1]<0||h[0]>=GW||h[1]>=GH||s.b.some(b=>b[0]===h[0]&&b[1]===h[1])){A.shake=10;A.over();return}
s.b.unshift(h);if(h[0]===s.food[0]&&h[1]===s.food[1]){A.score+=10;s.grow+=2;A.beep(400,.12,'sine',.08,900);A.burst(h[0]*Q+12,h[1]*Q+12,'#ff5470',10);do s.food=[Math.floor(A.rnd(0,GW)),Math.floor(A.rnd(2,GH))];while(s.b.some(b=>b[0]===s.food[0]&&b[1]===s.food[1]))}},
draw(g){for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){g.fillStyle=(x+y)%2?'#6fae4c':'#67a546';g.fillRect(x*Q,y*Q,Q,Q)}
g.fillStyle='#d62839';g.beginPath();g.arc(s.food[0]*Q+12.5,s.food[1]*Q+14,10,0,7);g.fill();g.fillStyle='#2d5a1b';g.fillRect(s.food[0]*Q+12,s.food[1]*Q,3,7);
s.b.forEach((b,i)=>{g.fillStyle=i?(i%2?'#f2a65a':'#ef8e36'):'#d9652b';g.beginPath();g.arc(b[0]*Q+12.5,b[1]*Q+12.5,i?11:13,0,7);g.fill()});
const h=s.b[0];g.fillStyle='#fff';for(const o of [-5,5]){g.beginPath();g.arc(h[0]*Q+12.5+s.d[0]*5+s.d[1]*o,h[1]*Q+12.5+s.d[1]*5+s.d[0]*o,4,0,7);g.fill()}}};
A.go();
