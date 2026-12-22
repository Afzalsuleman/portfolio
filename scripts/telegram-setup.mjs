// Usage:  TELEGRAM_BOT_TOKEN=123:abc node scripts/telegram-setup.mjs
// (or put TELEGRAM_BOT_TOKEN in .env.local and run:  node --env-file=.env.local scripts/telegram-setup.mjs)
//
// Before running: open your bot in Telegram, press Start and send it any message ("hi").
// This prints your chat id and sends you a test message so you know notifications work.

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error('Set TELEGRAM_BOT_TOKEN first (get it from @BotFather).');
  process.exit(1);
}

const api = (method, body) =>
  fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  }).then((r) => r.json());

const me = await api('getMe');
if (!me.ok) {
  console.error('Token rejected by Telegram:', me.description);
  process.exit(1);
}
console.log(`Bot OK: @${me.result.username}`);

const updates = await api('getUpdates');
const chats = new Map();
for (const u of updates.result ?? []) {
  const chat = u.message?.chat ?? u.my_chat_member?.chat;
  if (chat) chats.set(chat.id, chat.first_name ?? chat.title ?? 'chat');
}

if (chats.size === 0) {
  console.error(
    `No chats found. Open https://t.me/${me.result.username}, press Start, send "hi", then run this again.`,
  );
  process.exit(1);
}

for (const [id, name] of chats) {
  console.log(`TELEGRAM_CHAT_ID=${id}   (${name})`);
}
const [firstId] = chats.keys();
const sent = await api('sendMessage', {
  chat_id: firstId,
  text: '✅ Portfolio notifications are connected. Contact form messages will arrive here.',
});
console.log(sent.ok ? 'Test message sent. Check Telegram.' : `Test failed: ${sent.description}`);
