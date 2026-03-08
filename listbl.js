import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "ADDTIONAL", "whitelist.json");

function getData() {
if (!fs.existsSync(filePath)) return [];
return JSON.parse(fs.readFileSync(filePath));
}

async function listbl(sock, sender) {
const data = getData();

if (data.length === 0) {
return sock.sendMessage(sender, {
text: "📭 Tidak ada group dalam blacklist JPM."
});
}

let teks = `🚫 *DAFTAR BLACKLIST JPM*\n\n`;

data.forEach((id, i) => {
teks += `${i + 1}. ${id}\n`;
});

await sock.sendMessage(sender, { text: teks });
}

export default listbl;