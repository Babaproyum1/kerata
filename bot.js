require("./gel.js");
require("./asagi.js");
require("./savas.js");
require("./alias.js");
require("./duzen.js");
require("./gez.js");
require("./kolay.js");
require("./is.js");
require("./kaz2.js");
require("./kaz.js");
require("./bloklar.js");
require("./yuru.js");
require("./gor.js");
require("./yukleme.js");
const bedrock = require('bedrock-protocol')

const client = bedrock.createClient({
  raknetBackend: 'jsp-raknet',
  profilesFolder: './auth',
  realms: {
    pickRealm: (realms) => {
      console.log('Realmler:', realms.map(r => r.name))
      return realms[0]
    }
  }
})

function say(msg) {
  client.queue('text', {
    type: 'chat', needs_translation: false,
    source_name: client.username, xuid: '',
    platform_chat_id: '', has_filtered_message: false, category: "authored",
    message: msg
  })
}

client.on('spawn', () => {
  console.log('Girdim!')
  say('Merhaba, ben Kerata!')
})

client.on('text', (p) => {
//  if (p.type !== 'chat' || p.xuid === (client.profile && client.profile.xuid) || p.message.includes("komutunu duydum")) return
  if (p.message.toLowerCase().includes('kerata')) {
//    say(p.source_name + ', komutunu duydum: ' + p.message)
  }
})

client.on('error', (e) => console.log('Hata:', e))
client.on('close', () => console.log('Baglanti kapandi'))
client.on('kick', (p) => console.log('Atildi:', JSON.stringify(p)))
client.on('disconnect', (p) => console.log('Kopma:', JSON.stringify(p)))
require("./sohbet.js")(client,say)
require("./envanter.js")(client,say)
require("./hareket.js")(client,say)
