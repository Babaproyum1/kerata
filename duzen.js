const b=require("bedrock-protocol");const o=b.createClient;
b.createClient=a=>{const c=o(a);let inv=[],ad={},kur=0,busy=false,seq=-1001,son=null,eski=null,gorev=-1,gt=0;
c.on("item_registry",p=>{for(const i of p.itemstates||[])ad[i.runtime_id]=i.name});
c.on("inventory_content",p=>{if(p.window_id==="inventory")inv=p.input});
c.on("inventory_slot",p=>{if(p.window_id!=="inventory")return;const once=inv[p.slot];inv[p.slot]=p.item;if(busy||p.slot>8||bos(once)||!bos(p.item))return;const n=String(ad[once.network_id]||"");const t=HEDEF.slice(0,4).findIndex(r=>r.test(n));if(t>=0)kirildi(p.slot,t)});
c.on("item_stack_response",p=>{try{console.log("DUZEN yanit "+JSON.stringify(p.responses.map(r=>r.status)))}catch(x){}});
const nm=m=>String(m).toLocaleLowerCase("tr").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ç/g,"c").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u");
const bos=it=>!it||!it.network_id||!it.count;
const ismi=i=>bos(inv[i])?"":String(ad[inv[i].network_id]||"");
const RK=["netherite","diamond","iron","stone","golden","wooden"];
const rank=n=>{const i=RK.findIndex(x=>n.includes(x));return i<0?3.5:i};
const HEDEF=[/_axe$/,/_pickaxe$/,/_shovel$/,/_sword$/,/(bread|apple|steak|porkchop|cooked_|carrot|baked_potato|beef|mutton|chicken|pie|melon_slice)/];
const kap=(i,id)=>({slot_type:{container_id:"hotbar_and_inventory"},slot:i,stack_id:id});
const ISIM=["Baltam","Kazmam","Kuregim","Kilicim"];
const kirildi=(slot,t)=>{let best=-1,br=99;for(let i=0;i<36;i++){if(i===slot)continue;const n=ismi(i);if(!n||!HEDEF[t].test(n))continue;const r=rank(n);if(r<br){br=r;best=i}}
if(best<0){console.log("DUZEN yedek yok "+t);const dur=gorev===t&&Date.now()-gt<600000;if(dur){gorev=-1;try{if(eski)eski("kerata dur",()=>{})}catch(e){}}if(son)son(ISIM[t]+" kirildi, yedegi kalmadi!"+(dur?" Isi biraktim.":""));return}
busy=true;const act={type_id:"place",count:inv[best].count,source:kap(best,inv[best].stack_id||0),destination:kap(slot,0)};
try{c.queue("item_stack_request",{requests:[{request_id:seq,actions:[act],custom_names:[],cause:-1}]});seq-=2}catch(e){console.log("DUZEN hata "+e.message);busy=false;return}
inv[slot]=inv[best];inv[best]=null;console.log("DUZEN kirilan yerine "+best+"->"+slot);if(son)son(ISIM[t]+" kirildi, yenisini aldim.");setTimeout(()=>{busy=false},800)};
const duzenle=reply=>{if(busy)return reply("Zaten duzenliyorum.");busy=true;let say=0;
const bit=()=>{busy=false;reply(say?say+" esya yerlestirdim.":"Envanter zaten duzenli.")};
const adim=t=>{if(t>=HEDEF.length)return bit();let best=-1,br=99;
for(let i=t;i<36;i++){const n=ismi(i);if(!n||!HEDEF[t].test(n))continue;const r=rank(n)-(i===t?0.01:0);if(r<br){br=r;best=i}}
if(best<0||best===t)return adim(t+1);
const dolu=!bos(inv[t]);
const act=dolu?{type_id:"swap",source:kap(best,inv[best].stack_id||0),destination:kap(t,inv[t].stack_id||0)}:{type_id:"place",count:inv[best].count,source:kap(best,inv[best].stack_id||0),destination:kap(t,0)};
try{c.queue("item_stack_request",{requests:[{request_id:seq,actions:[act],custom_names:[],cause:-1}]});seq-=2}catch(e){console.log("DUZEN hata "+e.message);busy=false;return reply("Duzenleme hatasi: "+e.message)}
const tmp=inv[t];inv[t]=inv[best];inv[best]=dolu?tmp:null;say++;
console.log("DUZEN "+(dolu?"takas ":"koy ")+best+"->"+t);
setTimeout(()=>adim(t+1),400)};
adim(0)};
c.on("spawn",()=>setTimeout(()=>{if(kur++)return;const old=global.hareket;eski=old;
global.hareket=(m,reply)=>{if(String(m)!=="kerata dur")son=reply;const s=nm(m);if(/(^| )(dur|iptal|vazgec|yeter)( |$)/.test(s))gorev=-1;else if(/ (kaz|kir|kes|topla)/.test(s)){gorev=/agac|odun|direk|tahta/.test(s)?0:/tas/.test(s)?1:/toprak|kum|cakil/.test(s)?2:-1;gt=Date.now()}
if(/kerata/.test(s)&&/envanter|esyalar/.test(s)&&/duzen|duzel|sirala|toparla/.test(s)){duzenle(reply);return true}
return old?old(m,reply):false};console.log("DUZEN hazir")},8500));
return c};
