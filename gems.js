const N=8,S=56,OX=176,OY=44,C=['#ff5470','#ffd166','#4de1ff','#7dff8a','#c77dff','#ff9f43'];let s;
const game={id:'gems',name:'Gem Vault',help:'Tap two gems side by side to swap them. Match three or more. You have 90 seconds.',
init(){s={b:[],sel:null,time:90,wait:0,chain:0,back:null};do{for(let i=0;i<64;i++)do s.b[i]=mk();while((i%N>1&&s.b[i].c===s.b[i-1].c&&s.b[i].c===s.b[i-2].c)||(i>15&&s.b[i].c===s.b[i-8].c&&s.b[i].c===s.b[i-16].c))}while(!moves())},
click(x,y){const c=Math.floor((x-OX)/S),r=Math.floor((y-OY)/S);if(s.wait>0||c<0||r<0||c>=N||r>=N)return;const i=r*N+c;if(s.sel===null){s.sel=i;A.beep(400,.05,'sine',.05);return}
const k=s.sel,d=Math.abs(k%N-c)+Math.abs(Math.floor(k/N)-r);if(d!==1){s.sel=d?i:null;return}s.sel=null;swap(i,k);s.chain=0;s.wait=.2;s.back=find().size?null:[i,k]},
update(d){s.time-=d;if(s.time<=0){s.time=0;A.over();return}for(const q of s.b){q.dx*=Math.max(0,1-d*14);q.dy*=Math.max(0,1-d*14)}
if(s.wait>0&&(s.wait-=d)<=0){if(s.back){swap(...s.back);s.back=null;A.beep(150,.12,'square',.03);s.wait=.15;return}
const m=find();if(!m.size){if(!moves())do shuffle();while(find().size||!moves());return}
s.chain++;A.score+=m.size*10*s.chain;A.beep(400+s.chain*120,.15,'sine',.08,800+s.chain*120);
for(const i of m)A.burst(OX+i%N*S+S/2,OY+Math.floor(i/N)*S+S/2,C[s.b[i].c],7,140);
for(let c=0;c<N;c++){const col=[];for(let r=N-1;r>=0;r--)if(!m.has(r*N+c))col.push([s.b[r*N+c],r]);const gone=N-col.length;
for(let r=N-1,k=0;r>=0;r--,k++){let q;if(col[k]){q=col[k][0];q.dy-=(r-col[k][1])*S}else{q=mk();q.dy=-gone*S-20}s.b[r*N+c]=q}}s.wait=.38}},
draw(g){g.fillStyle='#17122b';g.fillRect(-9,-9,820,520);g.fillStyle='#0008';g.fillRect(OX-6,OY-6,N*S+12,N*S+12);g.save();g.beginPath();g.rect(OX-4,OY-4,N*S+8,N*S+8);g.clip();
s.b.forEach((q,i)=>{const x=OX+i%N*S+S/2+q.dx,y=OY+Math.floor(i/N)*S+S/2+q.dy,n=q.c+3;if(s.sel===i){g.fillStyle='#fff4';g.fillRect(x-S/2+2,y-S/2+2,S-4,S-4)}
g.fillStyle=C[q.c];g.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283-1.571;g.lineTo(x+Math.cos(a)*22,y+Math.sin(a)*22)}g.fill();g.fillStyle='#fff5';g.beginPath();g.arc(x-5,y-6,6,0,7);g.fill()});g.restore();
A.text('Time',710,90,20,'#b9c2ea','center');A.text(Math.ceil(s.time),710,136,44,s.time<11?'#ff5470':'#fff','center');if(s.chain>1&&s.wait>0)A.text('x'+s.chain,710,220,44,'#ffd166','center')}};
function mk(){return{c:Math.floor(Math.random()*6),dx:0,dy:0}}
function swap(a,b){const q=s.b;[q[a],q[b]]=[q[b],q[a]];const dx=(b%N-a%N)*S,dy=(Math.floor(b/N)-Math.floor(a/N))*S;q[a].dx+=dx;q[a].dy+=dy;q[b].dx-=dx;q[b].dy-=dy}
function find(){const m=new Set,q=s.b;for(let i=0;i<64;i++){if(i%N<6&&q[i].c===q[i+1].c&&q[i].c===q[i+2].c)[0,1,2].forEach(k=>m.add(i+k));if(i<48&&q[i].c===q[i+8].c&&q[i].c===q[i+16].c)[0,8,16].forEach(k=>m.add(i+k))}return m}
function moves(){const q=s.b;for(let i=0;i<64;i++)for(const k of [1,8]){if(k===1&&i%N===7||i+k>63)continue;[q[i],q[i+k]]=[q[i+k],q[i]];const ok=find().size;[q[i],q[i+k]]=[q[i+k],q[i]];if(ok)return true}return false}
function shuffle(){for(let i=63;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s.b[i],s.b[j]]=[s.b[j],s.b[i]]}}
A.go();
