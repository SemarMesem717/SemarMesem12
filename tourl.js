import fs from "fs";
import { ImageUploadService } from "node-upload-images";
import { isImageMessage, downloadAndSaveMedia } from "../lib/utils.js";

async function tourl(sock, sender, messages, key, messageEvent) {
  const message = messageEvent.messages?.[0];

  // Harus reply / kirim gambar
  if (!isImageMessage(messageEvent)) {
    return sock.sendMessage(sender, {
      text: "❗ Kirim atau reply *gambar* untuk diubah ke URL",
    });
  }

  let imagePath;
  try {
    const filename = `saurusOffc.png`;
    const success = await downloadAndSaveMedia(sock, message, filename);
    if (!success) throw new Error("Gagal download media");

    imagePath = `./tmp/${filename}`;

    const service = new ImageUploadService("pixhost.to");
    const { directLink } = await service.uploadFromBinary(
      fs.readFileSync(imagePath),
      filename
    );

    await sock.sendMessage(sender, {
      text: directLink.toString(),
    });

  } catch (e) {
    console.error("❌ TOURl Error:", e);
    await sock.sendMessage(sender, {
      text: "❌ Gagal mengupload gambar ke URL.",
    });
  } finally {
    if (imagePath && fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }
}

export default tourl;