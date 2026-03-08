import axios from "axios";

async function reactch(sock, sender, command, key, messageEvent) {

const args = command.split(" ").slice(1);

if (!args[0]) {
return sock.sendMessage(
sender,
{ text: "❗ Contoh:\n.reactch link 😹🥺😂🫩😥" },
{ quoted: messageEvent.messages[0] }
);
}

const link = args[0];
const emojiText = args.slice(1).join("");

if (!link) {
return sock.sendMessage(
sender,
{ text: "❗ Link channel tidak valid." },
{ quoted: messageEvent.messages[0] }
);
}

if (!emojiText) {
return sock.sendMessage(
sender,
{ text: "❗ Format emoji salah.\nContoh: 😱🥺😂" },
{ quoted: messageEvent.messages[0] }
);
}

await sock.sendMessage(
sender,
{ text: "_*Memproses Requesting Reaction*_" },
{ quoted: messageEvent.messages[0] }
);

try {

const emojis = Array.from(emojiText).join(",");

const { data } = await axios.get(
`https://api.fikmydomainsz.xyz/tools/reactchannel?link=${link}&emojis=${encodeURIComponent(emojis)}`
);

if (data.status) {

const hasil =
`_*Reaction Successfully*_\n` +
`_Channel_: ${data.links}\n` +
`_Emoji_: ${data.emojis}\n\n` +
`> ${data.kwontol}`;

return sock.sendMessage(
sender,
{ text: hasil },
{ quoted: messageEvent.messages[0] }
);

} else {
return sock.sendMessage(
sender,
{ text: data.error || "❗ Gagal memberikan reaction." },
{ quoted: messageEvent.messages[0] }
);
}

} catch (e) {

if (e.response && e.response.status === 429) {
return sock.sendMessage(
sender,
{ text: e.response.data.error },
{ quoted: messageEvent.messages[0] }
);
}

console.error(e);
return sock.sendMessage(
sender,
{ text: "❗ Terjadi kesalahan pada server API." },
{ quoted: messageEvent.messages[0] }
);
}

}

export default reactch;