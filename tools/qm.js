const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:fix1','true');localStorage.setItem('bishun:closet',JSON.stringify({gems:5,owned:['eyes:star','hair:bob','shoes:xmasb'],wear:{}}))});
await p.reload();await p.waitForTimeout(500);await p.click('[data-go=closet]');await p.waitForTimeout(300);await p.click('#toquest');await p.waitForTimeout(300);
await p.screenshot({path:'shots/Q_list.png'});
await p.click('#ql .pl:first-child button');await p.waitForTimeout(300);await p.screenshot({path:'shots/Q_ban.png'});
await p.evaluate(()=>{closet.wear.eyes='star';closet.wear.hair='bob';closet.wear.hairC='black';saveCloset();closetPage('shoes',home)});await p.waitForTimeout(200);
// click xmas boots tile
await p.evaluate(()=>{[...document.querySelectorAll('#cg .ct')].find(b=>b.textContent.includes('聖誕靴')).click()});await p.waitForTimeout(500);
console.log('overlay',await p.textContent('.over h3').catch(()=>null),await p.evaluate(()=>JSON.stringify(closet.qd)));
await p.screenshot({path:'shots/Q_done.png'});await p.click('#qok');
// math
await p.evaluate(()=>mathPage(home));await p.waitForTimeout(300);await p.screenshot({path:'shots/M.png'});
for(let n=0;n<6;n++){const q=await p.evaluate(()=>MATH_Q[mState().i%100][1]);for(const d of String(q))await p.click(`.pk[data-k="${d}"]`);await p.click('.pk[data-k="✔"]');await p.waitForTimeout(1300)}
await p.click('.pk[data-k="1"]');await p.click('.pk[data-k="✔"]');await p.waitForTimeout(200);console.log(await p.textContent('#mer'));
console.log('stars',await p.evaluate(()=>JSON.stringify(mState())));
await p.click('#todh');await p.waitForTimeout(400);
await p.evaluate(()=>{[...document.querySelectorAll('#hg .ct')].find(b=>b.textContent.includes('小沙發')).click()});await p.waitForTimeout(200);await p.click('.over [data-a=y]');await p.waitForTimeout(400);
await p.screenshot({path:'shots/DH.png'});console.log('after buy',await p.evaluate(()=>JSON.stringify([mState().star,owns('home:msofa')])));
console.log(await p.evaluate(()=>MATH_Q.slice(0,100).map(x=>x[0]).join(' | ')));
console.log(errs);await b.close()})();
