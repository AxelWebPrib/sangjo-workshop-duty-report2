# SANGJO WORKSHOP — Duty Report v1.0

Paket ini berisi:
- `SangjoDutyReport.lua` — GUI ImGui untuk MonetLoader Android 3.8.0.
- `api/report.js` — Vercel Function penerus laporan ke Discord.
- `vercel.json` — konfigurasi deployment.

## 1. Deploy backend Vercel
1. Buat project baru di Vercel dari folder backend ini (atau upload repository Git).
2. Di Project Settings → Environment Variables, tambahkan:
   - Name: `DISCORD_WEBHOOK_URL`
   - Value: URL webhook Discord milik server yang kamu kelola.
   - Name: `REPORT_API_KEY`
   - Value: buat token acak panjang (minimal 32 karakter).
3. Deploy project.
4. Catat alamat deployment, misalnya `https://nama-project.vercel.app`.

## 2. Atur Lua
Buka `SangjoDutyReport.lua`, ganti:
- `https://GANTI-DENGAN-PROJECT.vercel.app/api/report` dengan URL backend Vercel kamu dan akhiran `/api/report`.
- `GANTI_DENGAN_TOKEN_RAHASIA` dengan nilai yang sama seperti `REPORT_API_KEY` di Vercel.

Token di dalam Lua dapat diekstrak oleh orang yang memperoleh file script. Gunakan hanya untuk staff tepercaya dan rotasi token jika bocor.

## 3. Pasang di Android
Salin `SangjoDutyReport.lua` ke folder `monetloader` milik client SA-MP kamu, biasanya:
`/storage/emulated/0/Android/media/<package-client>/monetloader/`

Pastikan instalasi MonetLoader kamu menyediakan:
- `mimgui`
- `requests`
- `json`
- `lib.moonloader` / kompatibilitas MoonLoader

Jika salah satu modul tidak tersedia, script tidak akan bisa berjalan sampai library yang cocok dipasang. Jangan memasang library dari sumber yang tidak tepercaya.

## 4. Gunakan di game
Ketik `/dutyreport`.
1. Isi Nama UCP dan Nama IC.
2. Tekan MULAI DUTY.
3. Setelah selesai, tekan SELESAI DUTY & KIRIM LAPORAN.
4. Laporan akan diteruskan oleh Vercel ke channel Discord webhook.

## Catatan penting
- Waktu menggunakan jam perangkat Android.
- Durasi dihitung dari waktu mulai sampai selesai.
- Script ini adalah template awal; belum diuji langsung pada client SA-MP/MonetLoader milikmu.
- Untuk server publik, tambahkan autentikasi/token, pembatasan request (rate limit), dan validasi identitas staff. Jangan mengandalkan nama UCP saja sebagai bukti identitas.
- Jangan pernah membagikan URL webhook Discord.
