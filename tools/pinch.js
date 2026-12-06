const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:fix1','true');localStorage.setItem('bishun:closet',JSON.stringify({gems:5,owned:['home:bed'],wear:{}}))});
await p.reload();await p.waitForTimeout(500);await p.click('[data-go=house]');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const svg=document.querySelector('.homescene'),g=svg.querySelector('.hi[data-id=_me]'),bb=g.getBoundingClientRect(),cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;
 const ev=(t,id,x,y,tg)=>(tg||svg).dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch'}));
 ev('pointerdown',1,cx,cy,g.querySelector('*'));ev('pointerdown',2,cx+40,cy);ev('pointermove',2,cx+80,cy);ev('pointerup',2,cx+80,cy);ev('pointerup',1,cx,cy);return JSON.stringify(closet.lay)});
console.log(r,errs);await b.close()})();
