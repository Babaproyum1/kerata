const b=require("bedrock-protocol"),o=b.createClient;
b.createClient=a=>{const c=o(a),pl={};let sender="",kur=0,iptal=0;
c.on("add_player",p=>{pl[p.username]={id:String(p.runtime_id),pos:p.position,t:Date.now()}});
c.on("move_player",p=>{const id=String(p.runtime_id);for(const k in pl)if(pl[k].id===id){pl[k].pos=p.position;pl[k].t=Date.now()}});
c.on("text",p=>{if(p.source_name)sender=p.source_name});
c.on("spawn",()=>{if(kur++)return;setTimeout(()=>{
const old=global.hareket||(()=>false);
const bul=()=>{const ks=Object.keys(pl);if(!ks.length)return null;const lo=String(sender).toLowerCase();return ks.find(x=>x.toLowerCase()===lo)||ks.sort((a,b)=>pl[b].t-pl[a].t)[0]};
const hedef=()=>{const k=bul();if(!k)return null;const p=pl[k].pos;return "x="+Math.floor(p.x)+" y="+Math.floor(p.y-1.62+.05)+" z="+Math.floor(p.z)};
const git=(reply,su)=>{const h=hedef();if(!h)return reply("Seni goremiyorum, bir adim at (hareket et).");
const ts=global.tol;global.tol=2;global.suYuz=su;let n=0;
const son=m=>{global.tol=ts;global.suYuz=false;
if(!su&&!iptal&&/Tam ulasamadim|bulamad|Takildim/.test(m)){reply("Kara yolu yok, sudan geliyorum.");return git(reply,true)}
reply(m)};
console.log("GEL hedef "+h+(su?" (su)":""));
global.yuruGit(h,m=>{n++;console.log("GEL yuru: "+m);if(n===1&&/^Gidiyorum/.test(m))return;son(m)})};
global.hareket=(m,reply)=>{
const s=String(m).toLocaleLowerCase("tr").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ç/g,"c").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u");
if(/(^|\s)(dur|iptal|vazgec|yeter)(\s|$)/.test(s))iptal=1;
if(!/(^|\s)gel(\s|$)/.test(s)||/ (kaz|kir|kes|bul|topla|git)/.test(s))return old(m,reply);
iptal=0;reply("Geliyorum.");git(reply,false);return true};
console.log("GEL hazir")},9500)});
return c};
