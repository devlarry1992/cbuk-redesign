// pulls each CBUK image at the largest size their image handler will serve
import fs from 'node:fs';
const ids = process.argv.slice(2);
const out = [];
for (const id of ids) {
  for (const url of [
    `https://www.childbereavementuk.org/GetImage.aspx?IDMF=${id}&w=2400&h=2400&src=mc`,
    `https://www.childbereavementuk.org/handlers/getimage.ashx?idmf=${id}&w=2400`,
  ]) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
      if (!r.ok) continue;
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length < 2000) continue;
      const ext = (r.headers.get('content-type') || '').includes('png') ? 'png' : 'jpg';
      fs.writeFileSync(`raw/${id}.${ext}`, b);
      out.push(`${id}.${ext} ${b.length}`);
      break;
    } catch {}
  }
}
console.log(out.join('\n'));
