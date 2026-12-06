const b=require("bedrock-protocol");const o=b.createClient;
b.createClient=a=>{const c=o(a);
let inv=[],ad={},pl={},sender=null,tgt=null,timer=null,busy=false,goal=null,rid=0,seq=-1;
const nm=m=>String(m).toLocaleLowerCase("tr").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ç/g,"c").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u");
c.on("start_game",p=>{rid=p.runtime_entity_id});
c.on("item_registry",p=>{for(const i of p.itemstates||[])ad[i.runtime_id]=i.name});
c.on("inventory_content",p=>{if(p.window_id==="inventory")inv=p.input});
c.on("inventory_slot",p=>{if(p.window_id==="inventory")inv[p.slot]=p.item});
c.on("add_player",p=>{pl[p.username]={id:String(p.runtime_id),pos:p.position,t:Date.now()};console.log("KOLAY oyuncu goruldu: "+p.username)});
c.on("move_player",p=>{const id=String(p.runtime_id);if(id===String(rid))return;let f=false;for(const k in pl)if(pl[k].id===id){pl[k].pos=p.position;pl[k].t=Date.now();f=true}if(!f){pl["?"+id]={id,pos:p.position,t:Date.now()};console.log("KOLAY oyuncu (hareketten): "+id)}});
c.on("remove_entity",()=>{});
c.on("item_stack_response",p=>{try{console.log("KOLAY yanit "+JSON.stringify(p.responses.map(r=>r.status)))}catch(x){}});
c.on("text",p=>{if(/kerata/i.test(p.message||""))sender=p.source_name;});
const bul=()=>{const ks=Object.keys(pl);if(!ks.length)return null;const lo=String(sender||"").toLowerCase();const k=ks.find(x=>x.toLowerCase()===lo)||ks.sort((a,b)=>pl[b].t-pl[a].t)[0];return k};
const blok=p=>({x:Math.floor(p.x),y:Math.round(p.y-1.62),z:Math.floor(p.z)});
const git=(p,bitti)=>{if(!global.yuruGit)return bitti();let d=false;const son=()=>{if(d)return;d=true;global.tol=undefined;bitti()};setTimeout(son,20000);try{global.tol=2;global.yuruGit("x="+p.x+" y="+p.y+" z="+p.z,r=>{if(!/^Gidiyorum/.test(r))son()})}catch(e){console.log("KOLAY git hatasi "+e.message);son()}};
const durdur=()=>{if(timer)clearInterval(timer);timer=null;tgt=null;busy=false};
const takip=reply=>{const kk=bul();console.log("KOLAY sender="+sender+" oyuncular="+Object.keys(pl).join(","));if(!kk)return reply("Seni goremiyorum, bir adim at (hareket et).");durdur();tgt=kk;reply("Tamam, seni takip ediyorum.");
timer=setInterval(()=>{const e=pl[tgt];if(!e||busy)return;const p=blok(e.pos);if(goal&&Math.hypot(p.x-goal.x,p.z-goal.z)<=3&&Math.abs(p.y-goal.y)<=2)return;goal=p;busy=true;git(p,()=>{busy=false})},2500)};
const TR={tas:"cobble|stone",toprak:"dirt",kum:"sand",odun:"_log",tahta:"planks",cakil:"gravel",komur:"coal",demir:"iron",elmas:"diamond",deri:"leather",cubuk:"stick",yumurta:"egg"};
const at=(s,reply)=>{const k=s.replace(/kerata|bana|butun|hepsini|hepsi|tum|kirik|\bat\b|[a-z]*lari\b|[a-z]*leri\b/g,m=>m).split(/\s+/).filter(x=>x&&!/^(kerata|bana|butun|hepsini|hepsi|tum|kirik|at)$/.test(x)).map(x=>x.replace(/(lar|ler)i$/,"").replace(/(lari|leri)$/,""));
const hep=/hepsini|tum esya|butun esya/.test(s)&&!k.length;
const re=k.length?new RegExp(k.map(x=>TR[x]||x).join("|")):null;
const liste=[];inv.forEach((it,i)=>{if(!it||!it.network_id||!it.count)return;const n=ad[it.network_id]||"";if(hep||(re&&re.test(n)))liste.push({it,i})});
if(!liste.length)return reply("Envanterde bulamadim.");
const kw=bul();const w=kw&&pl[kw];const yap=()=>{let top=0;liste.forEach((x,j)=>setTimeout(()=>{try{c.queue("item_stack_request",{requests:[{request_id:seq,actions:[{type_id:"drop",count:x.it.count,source:{slot_type:{container_id:"hotbar_and_inventory"},slot:x.i,stack_id:x.it.stack_id},randomly:false}],custom_names:[],cause:-1}]});seq-=2;top+=x.it.count}catch(e){console.log("KOLAY at hatasi "+e.message)}},j*400));setTimeout(()=>reply(liste.length+" yigin atildi ("+top+" adet)"),liste.length*400+400)};
if(w)git(blok(w.pos),yap);else yap()};
let kur=0;c.on("spawn",()=>setTimeout(()=>{if(kur++)return;const old=global.hareket;global.hareket=(m,reply)=>{const s=nm(m);console.log("MSG ["+m+"]");
if(/(^| )(dur|iptal|vazgec|yeter)( |$)/.test(s)&&tgt){durdur();reply("Takibi biraktim.")}
if(/takip/.test(s)&&!/birak|dur/.test(s)){takip(reply);return true}
if(/\bat\b/.test(s)&&!/atla/.test(s)){at(s,reply);return true}
return old?old(m,reply):false};console.log("KOLAY hazir")},7500));
return c};
