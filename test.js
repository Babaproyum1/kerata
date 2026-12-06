const { Authflow, Titles } = require('prismarine-auth')
const f = new Authflow('kerata', './auth', { authTitle: Titles.MinecraftNintendoSwitch, deviceType: 'Nintendo', flow: 'live' }, (r) => console.log(r.message))
f.getXboxToken('https://pocket.realms.minecraft.net/').then(() => console.log('TAMAM')).catch(e => console.log('HATA:', e.message))
