import QRCode from 'qrcode';
import fs from 'node:fs/promises';
import path from 'node:path';


const outDir = path.join(process.cwd(), 'static', 'qrcodes');
await fs.mkdir(outDir, { recursive: true });


export async function ensureQrForItem(item) {
if (!item.qrCode) item.qrCode = `ITEM:${item._id.toString()}`;
const fp = path.join(outDir, `${item._id}.png`);
await QRCode.toFile(fp, item.qrCode, { margin: 1, width: 512 });
item.qrImageUrl = `/static/qrcodes/${item._id}.png`;
await item.save();
return item.qrImageUrl;
}