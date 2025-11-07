import fetch from "node-fetch";

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;
const CHECK_INTERVAL = process.env.CHECK_INTERVAL || 30;

console.log("Bot started");

async function sendMessage(text) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text
    })
  });
}

async function loop() {
  console.log("Checking payments...");
  await sendMessage("✅ Bot aktif! (test mesajı)");
  // Buraya banka kontrol kodu daha sonra eklenir.
}

setInterval(loop, CHECK_INTERVAL * 1000);
