const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:closet',JSON.stringify({gems:10,owned:['home:fence'],wear:{}}))});
await p.reload();await p.waitForTimeout(800);await p.screenshot({path:'shots/fx.png'});console.log(await p.textContent('.over h3'));await p.click('#fxok');
await p.reload();await p.waitForTimeout(600);console.log(!!(await p.$('.over')),await p.evaluate(()=>closet.gems));console.log(errs);await b.close()})();
