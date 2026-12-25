// Small shared engine: loop, keys, pointer, sound, score, start and end screens.
const A = {W:800,H:500,keys:{},p:{x:400,y:250,down:false,used:false},score:0,on:false,parts:[],shake:0};
const cv = document.getElementById('c'), g = cv.getContext('2d'), over = document.getElementById('over');
cv.width = A.W; cv.height = A.H;
let ac, muted = false;
A.beep = (f,t=.08,type='square',v=.04,to=f) => { if (muted||!ac) return; const o=ac.createOscillator(),n=ac.createGain(),k=ac.currentTime;
  o.type=type;o.frequency.setValueAtTime(f,k);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),k+t);n.gain.setValueAtTime(v,k);n.gain.exponentialRampToValueAtTime(.0001,k+t);o.connect(n).connect(ac.destination);o.start();o.stop(k+t);};
A.rnd = (a,b) => a+Math.random()*(b-a);
A.burst = (x,y,col,n=14,s=180) => { for(let i=0;i<n;i++){const a=A.rnd(0,6.28),v=A.rnd(.2,1)*s;A.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:A.rnd(.3,.7),col});} };
A.text = (s,x,y,size=22,col='#fff',al='left') => { g.font='700 '+size+'px system-ui';g.textAlign=al;g.fillStyle=col;g.fillText(s,x,y); };
const best = () => { try { return +localStorage['best_'+game.id]||0 } catch { return 0 } };
A.over = () => { if(!A.on) return; A.on=false; A.beep(300,.5,'sawtooth',.05,60); const b=best(), s=Math.floor(A.score);
  if(s>b) try{localStorage['best_'+game.id]=s}catch{}
  screen_(s>b?'New best!':'Game over','Score '+s+'. Best '+Math.max(s,b)+'.','Play again'); };
function screen_(t,p,b){ over.innerHTML='<h2></h2><p></p><button></button>'; over.children[0].textContent=t; over.children[1].textContent=p; const k=over.children[2]; k.textContent=b; k.onclick=A.start; over.hidden=false; k.focus({preventScroll:true}); }
A.start = () => { try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume()}catch{} A.keys={};A.p.used=false;A.p.down=false;A.score=0;A.parts=[];A.shake=0;game.init();over.hidden=true;A.on=true; };
A.step = dt => { if(A.on) game.update(dt); A.shake=Math.max(0,A.shake-dt*30);
  for(const q of A.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt} A.parts=A.parts.filter(q=>q.t>0); };
A.paint = () => { g.setTransform(1,0,0,1,0,0); g.save(); if(A.shake) g.translate(A.rnd(-1,1)*A.shake,A.rnd(-1,1)*A.shake); game.draw(g);
  for(const q of A.parts){g.globalAlpha=Math.min(1,q.t*3);g.fillStyle=q.col;g.fillRect(q.x-2,q.y-2,5,5)} g.globalAlpha=1; g.restore(); A.text('Score '+Math.floor(A.score),14,30); };
addEventListener('keydown',e=>{ if(e.target.tagName==='BUTTON'&&!A.on) return; const k=e.key.toLowerCase();
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&A.on) e.preventDefault(); if(k==='m') muted=!muted;
  if(!e.repeat&&A.on&&game.press&&(k===' '||k==='arrowup'||k==='w')) game.press(); A.keys[k]=true; });
addEventListener('keyup',e=>A.keys[e.key.toLowerCase()]=false);
addEventListener('blur',()=>A.keys={});
const at=e=>{const r=cv.getBoundingClientRect();A.p.x=(e.clientX-r.left)*A.W/r.width;A.p.y=(e.clientY-r.top)*A.H/r.height;};
cv.addEventListener('pointerdown',e=>{at(e);A.p.down=A.p.used=true;if(A.on&&game.press)game.press();if(A.on&&game.click)game.click(A.p.x,A.p.y);});
cv.addEventListener('pointermove',e=>{at(e);if(e.pointerType==='mouse')A.p.used=true;});
addEventListener('pointerup',()=>A.p.down=false);
A.dir = () => { const k=A.keys; return [(k.arrowright||k.d?1:0)-(k.arrowleft||k.a?1:0),(k.arrowdown||k.s?1:0)-(k.arrowup||k.w?1:0)]; };
A.go = () => { game.init(); screen_(game.name,game.help,'Play'); let last=performance.now();
  const f=n=>{const dt=Math.min(.033,(n-last)/1000);last=n;A.step(dt);A.paint();requestAnimationFrame(f)};requestAnimationFrame(f); };
