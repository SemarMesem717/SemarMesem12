async function cekid(sock, sender, command, key, messageEvent) {

const args = command.split(" ").slice(1);

if (!args[0]) {
return sock.sendMessage(
sender,
{
text:
"❗ Contoh penggunaan:\n\n" +
".cekid https://chat.whatsapp.com/xxxxx\n" +
".cekid https://whatsapp.com/channel/xxxxx"
},
{ quoted: messageEvent.messages[0] }
);
}

const input = args[0].trim();

try {

// ===== CEK CHANNEL =====
if (input.includes("whatsapp.com/channel/")) {
const invite = input.split("channel/")[1]?.split("?")[0];
if (!invite) {
return sock.sendMessage(
sender,
{ text: "❗ Link channel tidak valid." },
{ quoted: messageEvent.messages[0] }
);
}

const data = await sock.newsletterMetadata("invite", invite);
const meta = data.thread_metadata || {};

return sock.sendMessage(
sender,
{
text:
`乂 *CHANNEL DITEMUKAN*\n\n` +
`◦ ID Channel:\n${data.id}\n\n` +
`◦ Nama: ${meta.name?.text || "-"}\n` +
`◦ Subscribers: ${meta.subscribers_count || "0"}\n` +
`◦ Status: ${data.state?.type || "-"}\n` +
`◦ Verifikasi: ${meta.verification || "UNVERIFIED"}\n\n` +
`◦ Deskripsi:\n${meta.description?.text || "-"}`
},
{ quoted: messageEvent.messages[0] }
);
}

// ===== CEK GROUP =====
if (input.includes("chat.whatsapp.com/")) {
const invite = input.split("chat.whatsapp.com/")[1]?.split("?")[0];
if (!invite) {
return sock.sendMessage(
sender,
{ text: "❗ Link grup tidak valid." },
{ quoted: messageEvent.messages[0] }
);
}

const data = await sock.groupGetInviteInfo(invite);

return sock.sendMessage(
sender,
{
text:
`乂 *GROUP DITEMUKAN*\n\n` +
`◦ ID Group:\n${data.id}\n\n` +
`◦ Nama: ${data.subject}\n` +
`◦ Member: ${data.size}\n` +
`◦ Admin: ${data.participants?.filter(p => p.admin).length || 0}\n` +
`◦ Deskripsi:\n${data.desc || "-"}`
},
{ quoted: messageEvent.messages[0] }
);
}

return sock.sendMessage(
sender,
{ text: "❗ Link tidak dikenali. Gunakan link Group atau Channel WhatsApp." },
{ quoted: messageEvent.messages[0] }
);

} catch (err) {
console.error(err);
return sock.sendMessage(
sender,
{ text: "❗ Gagal mengambil data. Pastikan link valid & bot tidak diblokir." },
{ quoted: messageEvent.messages[0] }
);
}

}

export default cekid;