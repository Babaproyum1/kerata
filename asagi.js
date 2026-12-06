const b=require("bedrock-protocol"),o=b.createClient;
b.createClient=a=>{const c=o(a);let pos=null,yaw=0,kur=0,aktif=false,iptal=false;
const q=c.queue.bind(c);
c.queue=(n,p)=>{if(n==="player_auth_input"){if(p.position)pos=p.position;if(typeof p.yaw==="number")yaw=p.yaw}return q(n,p)};
c.on("spawn",()=>{if(kur++)return;setTimeout(()=>{
const old=global.hareket||(()=>false);
const L=s=>console.log("MERDIVEN "+s);
const ad=(x,y,z)=>{try{return global.gorGet(x,y,z)}catch(e){return null}};
const bak=()=>new Promise(r=>{const t=setTimeout(r,15000);old("kerata tas bul",()=>{clearTimeout(t);r()})});
const kir=(x,y,z,s)=>new Promise(r=>{let n=0,d=0;const t=setTimeout(()=>f(0),25000);
const f=v=>{if(d)return;d=1;global.zorla=null;clearTimeout(t);r(v)};
global.zorla="x="+x+" y="+y+" z="+z+"), 1 blok, "+s+")";
old("kerata toprak kaz",m=>{n++;L("kir: "+m);if(/^(Bloga|Bulamad)/.test(m))f(0);else if(n>1)f(1)})});
const git=(x,y,z)=>new Promise(r=>{let n=0,d=0;const ts=global.tol;global.tol=0.7;
const t=setTimeout(()=>f(0),15000);
const f=v=>{if(d)return;d=1;global.tol=ts;clearTimeout(t);r(v)};
global.yuruGit("x="+x+" y="+y+" z="+z,m=>{n++;L("yuru: "+m);if(n>1||!/^Gidiyorum/.test(m))f(1)})});
const vardi=(x,y,z)=>Math.hypot(pos.x-x-.5,pos.z-z-.5)<.9&&Math.abs(pos.y-1.62-y)<.9;
const stone=s=>/(^|:)(stone|cobblestone|deepslate|andesite|diorite|granite)$/.test(s||"");
const hava=s=>/air/.test(s||"");
const teh=s=>/lava|water|fire|magma/.test(s||"");
const yon={kuzey:[0,-1],guney:[0,1],dogu:[1,0],bati:[-1,0]};
const calis=async(m,adim,reply)=>{
if(!pos)return reply("Konumumu bilmiyorum, biraz bekle.");
let d=yon[Object.keys(yon).find(k=>m.includes(k))];
if(!d){const x=-Math.sin(yaw*Math.PI/180),z=Math.cos(yaw*Math.PI/180);d=Math.abs(x)>Math.abs(z)?[Math.sign(x),0]:[0,Math.sign(z)]}
reply("Merdiven kaziyorum, tas gorunce dururum.");let ind=0;
for(let i=0;i<adim;i++){
if(iptal)return reply("Durdum.");
if(i%4===0)await bak();
const fx=Math.floor(pos.x),fy=Math.floor(pos.y-1.62+.05),fz=Math.floor(pos.z),nx=fx+d[0],nz=fz+d[1];
const col=[fy+1,fy,fy-1].map(y=>[y,ad(nx,y,nz)]),zem=ad(nx,fy-2,nz);
L("adim "+i+" ben "+fx+" "+fy+" "+fz+" on "+col.map(c=>c[1])+" zemin "+zem);
if(col.some(c=>c[1]==null)||zem==null)return reply("Alttaki bloklari goremiyorum, durdum.");
if(col.some(c=>teh(c[1]))||teh(zem))return reply("Onde lav/su var, durdum!");
if(col.some(c=>stone(c[1]))||stone(zem))return reply("Tas buldum! Simdi 'kerata tas kaz 5' de. ("+ind+" basamak indim)");
if(hava(zem))return reply("Asagisi bos (magara?), durdum.");
for(const [y,s] of col){if(hava(s))continue;if(iptal)return reply("Durdum.");await kir(nx,y,nz,s)}
await git(nx,fy-1,nz);
if(!vardi(nx,fy-1,nz)){await git(nx,fy-1,nz);if(!vardi(nx,fy-1,nz)){L("konum "+pos.x+" "+pos.y+" "+pos.z);return reply("Basamaga yuruyemedim, durdum.")}}
ind++}
reply("Adim sayisi doldu, tas cikmadi ("+ind+" basamak).")};
global.hareket=(m,reply)=>{
const s=String(m).toLocaleLowerCase("tr").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ç/g,"c").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u");
if(/(^|\s)(dur|iptal|vazgec|yeter)(\s|$)/.test(s)){iptal=true;return old(m,reply)}
if(!/merdiven/.test(s))return old(m,reply);
if(aktif){reply("Zaten kaziyorum.");return true}
aktif=true;iptal=false;
calis(s,+(/(\d+)/.exec(s)||[])[1]||20,reply).catch(e=>{L("HATA "+e);reply("Hata oldu.")}).finally(()=>{aktif=false});
return true};
console.log("MERDIVEN hazir")},5500)});
return c};
