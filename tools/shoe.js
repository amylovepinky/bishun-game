const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:600,height:300}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');await p.waitForTimeout(600);
const html=await p.evaluate(()=>['white','pink','rainbow'].map(c=>dollSVG({...WEAR0,shoes:'glass',shoesC:c},{vb:'40 230 120 80'})).join('')+['white','pink'].map(c=>dollSVG({...WEAR0,shoes:'xmasb',shoesC:c},{vb:'40 230 120 80'})).join(''));
await p.setContent('<div style="display:flex;gap:4px">'+html.replace(/<svg/g,'<svg width="110" height="80"')+'</div>');await p.screenshot({path:'shots/shoe.png'});
console.log(errs);await b.close()})();
