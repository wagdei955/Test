# Prime Oud — ملفات النسخة 21 الداعمة

الملفات المولّدة متوافقة مع الحقول والمفاتيح الموجودة في `index.html`:

- `manifest.json`: تعريف PWA، الاتجاه `rtl`، الألوان، وأيقونات `./oud2.JPEG`.
- `sw.js`: Service Worker مع `SKIP_WAITING` وتحديث تلقائي للكاش (`prime-oud-v21`).
- `worker.js` و `wrangler.toml`: Cloudflare Worker للمسارات `/new-order`، `/cancel-order`، `/new-review`، `/chat/messages`، `/chat/send` مع خصم/استعادة المخزون، إشعارات Telegram، ومزامنة JSONBin (`6b238c7c26847e55ce5f7c81`).
- `admin.html`: لوحة إدارة لإعدادات المتجر، البث العلوي، الكوبونات، أختام الولاء، وحالات الطلبات.

> ملاحظة: صور المنتج (`oud1.JPEG`, `oud2.JPEG`, `oud3.JPEG`) لم تكن مرفقة في الجلسة، لذا يجب رفعها بجانب `index.html` بنفس الأسماء.
