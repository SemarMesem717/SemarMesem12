import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "ADDTIONAL", "whitelist.json");

function getData() {
if (!fs.existsSync(filePath)) return [];
return JSON.parse(fs.readFileSync(filePath));
}

function saveData(data) {
fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

async function delbl(sock, sender, messages, key, messageEvent) {
const from = messageEvent.messages?.[0]?.key?.remoteJid;

if (!from || !from.endsWith("@g.us")) {
return sock.sendMessage(sender, {
text: "❌ Perintah ini hanya bisa digunakan di dalam group."
});
}

let data = getData();

if (!data.includes(from)) {
return sock.sendMessage(from, {
text: "⚠️ Group ini tidak ada di blacklist JPM."
});
}

data = data.filter(id => id !== from);
saveData(data);

await sock.sendMessage(from, {
text: "✅ Group ini berhasil dihapus dari blacklist JPM.\n\nGroup ini akan menerima JPM kembali."
});
}

export default delbl;