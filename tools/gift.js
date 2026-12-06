const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:fix1','true');localStorage.setItem('bishun:closet',JSON.stringify({gems:17,owned:['skirt:gown','home:bed'],wear:{}}));localStorage.setItem('bishun:rprog',JSON.stringify({l1:{trace:3}}))});
await p.reload();await p.waitForTimeout(600);await p.click('[data-go=levels]');await p.click('#pa');
const q=await p.textContent('label[for=pg]');const m=q.match(/(\d+)\s*×\s*(\d+)/);await p.fill('#pg',String(m[1]*m[2]));await p.click('#ok');await p.waitForTimeout(300);
await p.click('#rsu');await p.fill('#rt','筆順小畫家補發{"app":"bishun","gift":"g1206","gems":21,"owned":["shoes:glass","home:fence","skirt:gown","top:royal","head:crown"]}');await p.waitForTimeout(200);console.log(await p.textContent('#pv'));
await p.click('#go');await p.waitForTimeout(300);console.log(await p.textContent('#er'));await p.screenshot({path:'shots/gift.png'});
await p.click('#go');await p.waitForTimeout(200);console.log(await p.textContent('#er'));
await p.reload();await p.waitForTimeout(500);console.log(await p.evaluate(()=>JSON.stringify([closet.gems,closet.owned.filter(k=>/glass|fence|gown|bed/.test(k)),rprog])));console.log(errs);await b.close()})();
