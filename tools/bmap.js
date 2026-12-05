const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:lp',JSON.stringify({l1:[3,3,3],l2:[2,2,2],l3:[1,0,0]}));localStorage.setItem('bishun:lvset',JSON.stringify({lock:true,reps:1}))});
await p.reload();await p.waitForTimeout(700);await p.click('[data-go=levels]');await p.waitForTimeout(600);await p.screenshot({path:'shots/BM_lesson.png',fullPage:true});
console.log(await p.$$eval('.lvl',bs=>bs.map(b=>(b.classList.contains('boss')?'B':'L')+(b.classList.contains('locked')?'x':'o')).join(' ')));
await p.goto('http://localhost:8765/test.html');await p.waitForTimeout(500);await p.click('[data-go=race]');await p.waitForTimeout(600);await p.screenshot({path:'shots/BM_race.png',fullPage:true});
console.log(await p.$$eval('.lvl',bs=>bs.map(b=>(b.classList.contains('boss')?'B':'L')+(b.classList.contains('locked')?'x':'o')).join(' ')));
console.log(errs);await b.close()})();
