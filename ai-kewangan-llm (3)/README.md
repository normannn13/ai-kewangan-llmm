# AI Kewangan Islam (LLM) - Deployable Demo (Netlify)

Ini projek demo: frontend (index.html) + Netlify Function (`netlify/functions/ask.js`) yang memanggil OpenAI Chat Completions API.

## Langkah ringkas untuk deploy (Netlify)
1. Daftar / Log masuk ke https://app.netlify.com
2. **Important:** Dapatkan `OPENAI_API_KEY` dari OpenAI (https://platform.openai.com/account/api-keys).
3. Buka "Sites" → "Add new site" → "Import from Git" (atau deploy manual dengan drag & drop).
   - Jika guna Git, push repo anda (folder ini) ke GitHub, kemudian sambung repo pada Netlify.
4. Di settings site → Build & deploy → Environment → Environment variables, tambah:
   - `OPENAI_API_KEY` = (API key anda)
   - (Optional) `OPENAI_MODEL` = `gpt-4o-mini` (atau model yang anda mahu)
5. Trigger deploy. Selepas deploy siap, buka URL site anda. Frontend akan berinteraksi dengan function `/ .netlify/functions/ask`.

## Nota teknikal
- Fungsi menggunakan endpoint `https://api.openai.com/v1/chat/completions`. Sesuaikan `MODEL` jika perlu.
- Jangan letakkan `OPENAI_API_KEY` di frontend — simpan sebagai env var pada platform (Netlify/Vercel).
- Kos akan bergantung kepada model & penggunaan. Uji dengan soalan ringkas sebelum buka kepada umum.

## Troubleshooting
- Jika terima ralat `OPENAI_API_KEY not set in environment`, pastikan env var sudah ditambah dan redeploy.
- Untuk debug, lihat "Functions" logs pada dashboard Netlify.

## Penambahbaikan yang boleh dibuat
- Tambah caching untuk respons soalan yang sama.
- Implementasikan Retrieval-Augmented Generation (RAG) — simpan dokumen fatwa/garispanduan, buat embeddings dan carian untuk jawapan berasaskan sumber.
- UI: simpan sejarah chat, export, dan sokong multiple languages.

-- Sediakan oleh Norman (template untuk dilengkapkan & diubah suai)
