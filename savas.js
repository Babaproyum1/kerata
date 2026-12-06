const b=require("bedrock-protocol");const o = b.createClient;
b.createClient=a=>{const c=o(a);
let can=20,kacTil=0,rid=null,me=null,acik=true,hedef=null,timer=null,say=null,inv=[],ad={},kur=0,sonGit=0,gx=0,gz=0,bas=0;
const ent={},u2r={},swing={};
const q=c.queue.bind(c);
c.queue=(n,p)=>{if(n==="player_auth_input"&&p&&p.position)me=p.position;return q(n,p)};
const nm=m=>String(m).toLocaleLowerCase("tr").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ç/g,"c").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u");
c.on("start_game",p=>{rid=p.runtime_entity_id;if(!me&&p.player_position)me=p.player_position});
c.on("item_registry",p=>{for(const i of p.itemstates||[])ad[i.runtime_id]=i.name});
c.on("inventory_content",p=>{if(p.window_id==="inventory")inv=p.input});
c.on("inventory_slot",p=>{if(p.window_id==="inventory")inv[p.slot]=p.item});
const YOK=/item|arrow|xp_orb|painting|boat|minecart|falling|tnt|thrown|snowball|fireball|egg|pearl|lightning|armor_stand|npc|text|marker|area_effect/;
const kayit=(id,pos,tip,oyuncu,uid)=>{if(id==null||!pos)return;const k=String(id);const e=ent[k]||(ent[k]={});e.id=id;e.pos=pos;e.t=Date.now();if(tip!==undefined)e.tip=tip;if(oyuncu)e.oyuncu=true;if(uid!=null)u2r[String(uid)]=k};
c.on("add_player",p=>kayit(p.runtime_id,p.position,"player",true,p.unique_id));
c.on("add_entity",p=>kayit(p.runtime_id,p.position,String(p.entity_type||""),false,p.unique_id));
c.on("move_player",p=>kayit(p.runtime_id,p.position));
c.on("move_entity",p=>kayit(p.runtime_entity_id,p.position));
c.on("animate",p=>{if(/swing/.test(String(p.action_id)))swing[String(p.runtime_entity_id)]=Date.now()});
c.on("remove_entity",p=>{const k=u2r[String(p.entity_id_self!==undefined?p.entity_id_self:p.unique_id)];if(k){delete ent[k];if(hedef&&String(hedef)===k)bitir("Dusman gitti.")}});
const uzak=e=>{const dx=e.pos.x-me.x,dz=e.pos.z-me.z;return Math.hypot(dx,dz)};
const ayak=e=>e.oyuncu?e.pos.y-1.62:e.pos.y;
const bitir=m=>{if(timer,clearInterval(timer));timer=null;if(hedef!=null&&say&&m)say(m);hedef=null;global.tol=undefined};
const silah=()=>{let best=-1,br=99;const RK=["netherite","diamond","iron","stone","golden","wooden"];for(let i=0;i<9;i++){const it=inv[i];if(!it||!it.network_id)continue;const n=String(ad[it.network_id]||"");let r=-1;if(/_sword$/.test(n))r=0;else if(/_axe$/.test(n)&&!/pickaxe/.test(n))r=10;if(r<0)continue;const k=RK.findIndex(x=>n.includes(x));r+=k<0?3.5:k;if(r<br){br=r;best=i}}return best};
let secili=-2;
const elineAl=()=>{const s=silah();if(s<0||s===secili)return s;try{q("mob_equipment",{runtime_entity_id:rid,item:inv[s],slot:s,selected_slot:s,window_id:"inventory"});secili=s}catch(e){console.log("SAVAS silah hatasi "+e.message)}return s};
const vur=e=>{const s=elineAl();const it=s>=0?inv[s]:{network_id:0};
try{q("inventory_transaction",{transaction:{legacy:{legacy_request_id:0},transaction_type:"item_use_on_entity",actions:[],data:{entity_runtime_id:e.id,action_type:"attack",hotbar_slot:s<0?0:s,held_item:it,player_pos:{x:me.x,y:me.y,z:me.z},click_pos:{x:0,y:0,z:0}}}})}catch(x){console.log("SAVAS vurus hatasi "+x.message)}};
const dongu=()=>{const e=ent[String(hedef)];if(!e||!me)return bitir("Dusman yok oldu.");
if(Date.now()-e.t>6000||Date.now()-bas>90000)return bitir("Dusmani kaybettim.");
const d=uzak(e);
if(d>3.1||Math.abs(ayak(e)-(me.y-1.62))>3){if(global.yuruGit&&(Date.now()-sonGit>1200||Math.hypot(e.pos.x-gx,e.pos.z-gz)>2)){sonGit=Date.now();gx=e.pos.x;gz=e.pos.z;try{global.tol=1;global.yuruGit("x="+Math.floor(e.pos.x)+" y="+Math.floor(ayak(e)+.2)+" z="+Math.floor(e.pos.z),()=>{})}catch(x){}}}
else vur(e)};
let old=null;
const basla=()=>{if(Date.now()<kacTil)return;if(!acik||!me||rid==null)return;if(hedef!=null)return;
let best=null,bs=-1;const now=Date.now();
for(const k in ent){const e=ent[k];if(String(e.id)===String(rid))continue;if(e.tip&&YOK.test(e.tip))continue;if(now-e.t>5000)continue;const d=uzak(e);if(d>7)continue;let sk=100-d*10;if(swing[k]&&now-swing[k]<1500)sk+=1000;if(e.oyuncu)sk+=5;if(sk>bs){bs=sk;best=e}}
if(!best)return;hedef=best.id;bas=Date.now();secili=-2;console.log("SAVAS hedef "+(best.tip||"?")+" "+uzak(best).toFixed(1)+" blok");
if(say)say("Bana vurana karsilik veriyorum!");
try{if(old)old("kerata dur",()=>{})}catch(e){}
timer=setInterval(dongu,450)};
c.on("entity_event",p=>{if(rid==null||String(p.runtime_entity_id)!==String(rid))return;if(p.event_id==="hurt_animation")setTimeout(basla,60);
});
c.on("entity_event",p=>{if(hedef!=null&&String(p.runtime_entity_id)===String(hedef)&&p.event_id==="death_animation")bitir("Dusman oldu.")});
c.on("death_info",()=>bitir(null));
const kacis=()=>{const e=hedef!=null?ent[String(hedef)]:null;let ex=e?e.pos.x:null,ez=e?e.pos.z:null;
if(ex==null&&me){let bd=99;for(const k in ent){const t=ent[k];if(String(t.id)===String(rid)||(t.tip&&YOK.test(t.tip))||Date.now()-t.t>5000)continue;const d=uzak(t);if(d<bd&&d<=10){bd=d;ex=t.pos.x;ez=t.pos.z}}}
if(ex==null||!me)return;
bitir(null);kacTil=Date.now()+20000;if(say)say("Canim azaldi ("+Math.round(can)+"), kaciyorum!");
try{if(old)old("kerata dur",()=>{})}catch(e){}
const ac0=Math.atan2(me.z-ez,me.x-ex);const ad2=[];for(const d of[25,15,8])for(const dy of[0,1,-1,2,-2])ad2.push([d,dy]);
const dn=i=>{if(i>=ad2.length)return;const[d,dy]=ad2[i];const x=Math.floor(me.x+Math.cos(ac0)*d),z=Math.floor(me.z+Math.sin(ac0)*d),y=Math.floor(me.y-1.62001+.2)+dy;let ilk=true;try{global.tol=1;global.yuruGit("x="+x+" y="+y+" z="+z,r=>{if(ilk){ilk=false;if(!/^Gidiyorum/.test(r))dn(i+1)}})}catch(e){}};
if(global.yuruGit)dn(0)};
c.on("update_attributes",p=>{if(rid==null||String(p.runtime_entity_id)!==String(rid))return;for(const a of p.attributes||[])if(/health/.test(String(a.name))){can=a.current;if(can<=8&&can>0&&Date.now()>kacTil)kacis()}});
c.on("set_health",p=>{if(typeof p.health==="number"){can=p.health;if(can<=8&&can>0&&Date.now()>kacTil)kacis()}});
c.on("spawn",()=>setTimeout(()=>{if(kur++)return;old=global.hareket;
global.hareket=(m,reply)=>{say=reply;const s=nm(m);
if(/savunma/.test(s)){if(/kapat|kapa|off|iptal/.test(s)){acik=false;bitir(null);reply("Savunma kapali.")}else{acik=true;reply("Savunma acik.")}return true}
if(/(^| )(dur|iptal|vazgec|yeter)( |$)/.test(s)&&hedef!=null)bitir("Tamam, birakiyorum.");
return old?old(m,reply):false};console.log("SAVAS hazir")},9000));
return c};
