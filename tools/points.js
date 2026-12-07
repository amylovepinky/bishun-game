const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const errs=[];
await ctx.addInitScript(()=>{const S=k=>JSON.parse(localStorage.getItem('__fc')||'{}'),W=o=>localStorage.setItem('__fc',JSON.stringify(o));
  const docRef=path=>({id:path.split('/').pop(),path,get:async()=>{const v=S()[path];return {id:path.split('/').pop(),exists:!!v,data:()=>v}},set:async d=>{const o=S();o[path]=d;W(o)},delete:async()=>{const o=S();delete o[path];W(o)},collection:sub=>colRef(path+'/'+sub)});
  const colRef=path=>{const q={doc:id=>docRef(path+'/'+id),_o:null,_l:1e9,orderBy(f,d){return {...q,_o:[f,d]}},limit(n){return {...this,_l:n}},async get(){const o=S();let ds=Object.keys(o).filter(k=>k.startsWith(path+'/')&&!k.slice(path.length+1).includes('/')).map(k=>({id:k.split('/').pop(),exists:true,data:()=>o[k]}));const [f,d]=this._o||['t','asc'];ds.sort((a,b)=>(a.data()[f]-b.data()[f])*(d==='desc'?-1:1));ds=ds.slice(0,this._l);return {docs:ds,size:ds.length,empty:!ds.length}}};return q};
  window.claude={use:async n=>n==='db'?{doc:docRef,collection:colRef}:n==='user'?{id:async()=>'u1'}:null}});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/test.html');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('bishun:fix1','true');localStorage.setItem('bishun:born','0');localStorage.setItem('bishun:closet',JSON.stringify({gems:30,owned:['home:bed','skirt:gown'],wear:{}}))});
await p.reload();await p.waitForTimeout(1200);
for(let i=0;i<14;i++){await p.evaluate(i=>{raceRecord(0,'trace',2)},i);await p.waitForTimeout(450)}
await p.waitForTimeout(800);
console.log('points',await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('__fc'))).filter(k=>k.includes('points')).length));
// lose items locally then restore from point
await p.evaluate(()=>{closet.owned=closet.owned.filter(k=>k!=='skirt:gown');closet.gems=2;saveCloset()});await p.waitForTimeout(300);
await p.evaluate(()=>loadBackup());await p.waitForTimeout(600);await p.screenshot({path:'shots/points.png',fullPage:true});
await p.click('[data-cp="0"]');await p.click('[data-cp="0"]');await p.waitForTimeout(2500);
console.log('after',await p.evaluate(()=>JSON.stringify([closet.gems,closet.owned.includes('skirt:gown')])));
console.log(errs);await b.close()})();
