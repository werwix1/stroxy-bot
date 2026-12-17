const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');

const TOKEN = process.env.BOT_TOKEN || '9298375278:AAHCYR3aTs9-ptBSj4JYjO1DrykzTvVs1rM';
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || '9127868460';
const SITE_URL = 'https://werwix1.github.io/stroxy_store/';

const bot = new TelegramBot(TOKEN, { polling: true });
const app = express();
app.use(cors());
app.use(express.json());

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id,
    'Привет! Это Stroxy_store ⭐\nНажми кнопку ниже, чтобы открыть магазин:',
    {
      reply_markup: {
        inline_keyboard: [[
          { text: '🛒 Открыть магазин', web_app: { url: SITE_URL } }
        ]]
      }
    }
  );
});

app.post('/order', async (req, res) => {
  const { items, total } = req.body;
  const text = '🛒 Новый заказ в Stroxy_store!\n\n' + items + '\n\n💰 Итого: ' + total;

  try {
    await bot.sendMessage(ADMIN_CHAT_ID, text);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false });
  }
});

bot.on('message', (msg) => {
  console.log('CHAT_ID:', msg.chat.id, '| user:', msg.from?.username);
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running on port', process.env.PORT || 3000);
});
