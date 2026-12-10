# DAPLE E-Commerce Website

Struktur project (semua file dalam satu folder, tanpa subfolder):
- index.html: struktur halaman website
- style.css: seluruh styling dan responsive layout
- script.js: katalog, filter produk, keranjang, checkout demo, dan newsletter demo

Cara menjalankan:
1. Ekstrak file ZIP.
2. Pastikan semua file (HTML, CSS, JS, dan gambar) berada dalam folder yang sama.
3. Buka index.html menggunakan browser, atau jalankan folder dengan VS Code Live Server.

Catatan:
Website ini merupakan prototype frontend. Keranjang tersimpan di localStorage browser.
Checkout dan newsletter belum terhubung ke backend, database, payment gateway, atau layanan email.
Untuk transaksi sungguhan, integrasikan backend, sistem stok, ongkir, dan payment gateway.


## Homepage hero image
The homepage opening banner uses `daple-home-hero.png`. Keep this image in the same folder as `index.html` so the hero displays correctly. The “ORDER NOW!” area is clickable and links to the product catalogue.


## Product catalogue images
The product catalogue uses the supplied PDF images stored in the same folder as `index.html`. Keep all image files there and preserve their filenames. The catalogue now includes a DPL Knit Beanie product based on the beanie photo in the PDF. Its listed price (Rp129.000) is a suggested placeholder and should be confirmed before publishing.
