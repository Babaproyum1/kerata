const fs = require('fs');

const token = fs.readFileSync(
  process.env.HOME + '/.config/kerata/telegram_token',
  'utf8'
).trim();

let offset = 0;

async function send(chatId, message) {
  const url = 'https://api.telegram.org/bot' + token + '/sendMessage';

  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  });
}

async function listen() {
  console.log('Telegram dinleyicisi basladi.');

  while (true) {
    try {
      const url = 'https://api.telegram.org/bot' + token +
        '/getUpdates?offset=' + offset + '&timeout=30';

      const response = await fetch(url);
      const data = await response.json();

      for (const update of data.result || []) {
        offset = update.update_id + 1;

        const message = update.message;
        if (!message || !message.text) continue;

        console.log('Mesaj:', message.text);

        if (message.text === '/start') {
          await send(message.chat.id, 'Kerata baglantisi hazir!');
        } else {
          await send(message.chat.id, 'Mesajini aldim: ' + message.text);
        }
      }
    } catch (error) {
      console.log('Hata:', error.message);
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }
}

listen();
