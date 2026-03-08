import fetch from "node-fetch";

async function play(sock, sender, command, key, messageEvent) {

const args = command.split(" ").slice(1);
if (!args[0]) {
return sock.sendMessage(
sender,
{ text: "Masukkan judul lagu.\nContoh: .play judul lagu" },
{ quoted: messageEvent.messages[0] }
);
}

const query = encodeURIComponent(args.join(" "));
const api = `https://api.nekolabs.web.id/downloader/youtube/play/v1?q=${query}`;

try {
const res = await fetch(api);
if (!res.ok) throw new Error("Gagal mengambil data API");

const json = await res.json();
if (!json.success) throw new Error("API gagal");

const { metadata, downloadUrl } = json.result;

const teks =
`◦ *Judul* : ${metadata.title}
◦ *Channel* : ${metadata.channel}
◦ *Durasi* : ${metadata.duration}
◦ *Url* : ${metadata.url}

🎧 Audio sedang dikirim...`;

await sock.sendMessage(
sender,
{
image: { url: metadata.cover },
caption: teks
},
{ quoted: messageEvent.messages[0] }
);

await sock.sendMessage(
sender,
{
audio: { url: downloadUrl },
mimetype: "audio/mpeg",
fileName: `${metadata.title}.mp3`
},
{ quoted: messageEvent.messages[0] }
);

} catch (e) {
console.error(e);
await sock.sendMessage(
sender,
{ text: "❗ Terjadi kesalahan saat memproses lagu." },
{ quoted: messageEvent.messages[0] }
);
}

}

export default play;