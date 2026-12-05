const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:levels',JSON.stringify([{id:'a',title:'大',chars:'大'},{id:'b',title:'人',chars:'人'}]));localStorage.setItem('bishun:rprog',JSON.stringify({a:{trace:2}}))});
await p.reload();await p.waitForTimeout(700);await p.click('[data-go=race]');await p.waitForTimeout(600);
await p.locator('.lvl:not(.boss) >> nth=1 >> .node').click();await p.waitForTimeout(4300);
async function writeOne(){const box=await p.locator('#kbig').boundingBox();const c=(await p.textContent('#kch')).replace(/[「」\u{E01E0}-\u{E01EF}]/gu,'');
  const T=await p.evaluate(async c=>makeStrokes(await getChar(c),0,99).map(x=>x.t),c);const tr=(x,y)=>[box.x+x/512*box.width,box.y+y/512*box.height];
  for(const t of T){const r=[];for(let i=0;i<t.length-1;i++)for(let k=0;k<6;k++)r.push([t[i][0]+(t[i+1][0]-t[i][0])*k/6,t[i][1]+(t[i+1][1]-t[i][1])*k/6]);r.push(t.at(-1));
    await p.mouse.move(...tr(...r[0]));await p.mouse.down();for(const q of r)await p.mouse.move(...tr(...q));await p.mouse.move(...tr(r.at(-1)[0]+2,r.at(-1)[1]+2));await p.mouse.up();await p.waitForTimeout(120)}
  await p.waitForTimeout(600)}
for(let i=0;i<3;i++){if(await p.$('.over [data-a]'))break;await writeOne()}
await p.waitForTimeout(1200);await p.screenshot({path:'shots/LAST.png'});
await p.click('[data-a=rnext]');await p.waitForTimeout(4300);console.log(await p.textContent('.title'));
await p.goto('http://localhost:8765/test.html');await p.waitForTimeout(500);await p.click('[data-go=race]');await p.waitForTimeout(500);await p.screenshot({path:'shots/LASTmap.png'});
console.log(errs);await b.close()})();
