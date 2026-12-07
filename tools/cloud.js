const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const errs=[];
await ctx.addInitScript(()=>{const KEY='__fakecloud';
  window.claude={use:async n=>n==='db'?{doc:p=>({get:async()=>{const v=localStorage.getItem(KEY);return {exists:!!v,data:()=>v?JSON.parse(v):undefined}},set:async d=>{localStorage.setItem(KEY,JSON.stringify(d))}})}:n==='user'?{id:async()=>'u1'}:null}});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');
// 1: existing local progress gets pushed
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:fix1','true');localStorage.setItem('bishun:born','0');localStorage.setItem('bishun:closet',JSON.stringify({gems:30,owned:['home:bed','skirt:gown'],wear:{}}));localStorage.setItem('bishun:rprog',JSON.stringify({l1:{trace:3}}))});
await p.reload();await p.waitForTimeout(1200);
const c1=await p.evaluate(()=>JSON.parse(localStorage.getItem('__fakecloud')));console.log('pushed',c1&&JSON.parse(c1.data.closet).gems,c1&&c1.data.rprog);
// 2: wipe local (keep fake cloud), open, play a bit before sync
await p.evaluate(()=>{const c=localStorage.getItem('__fakecloud');localStorage.clear();localStorage.setItem('__fakecloud',c)});
await p.reload();await p.waitForTimeout(2000);
console.log('restored',await p.evaluate(()=>JSON.stringify([closet.gems,closet.owned.filter(k=>/bed|gown/.test(k)),rprog])));
// 3: earn gems, ensure pushed
await p.evaluate(()=>addGems(5));await p.waitForTimeout(3000);
console.log('cloud after',await p.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('__fakecloud')).data.closet).gems));
// parent page line
await p.evaluate(()=>parentHome());console.log(await p.textContent('.freebox:last-of-type'));
console.log(errs);await b.close()})();
