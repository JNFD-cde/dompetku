<div align="center">

<img src="gambar-readme/sampul.png" alt="Dompetku: catat keuangan dan bagi tagihan dengan mudah">

<br>

Aplikasi pencatat keuangan dan split bill berbahasa Indonesia untuk Android.<br>
Dapat digunakan tanpa internet, dan datanya tersimpan di Google Drive Anda sendiri.

<a href="https://jnfd-cde.github.io/dompetku/"><img src="gambar-readme/tombol-buka-aplikasi.png" height="46" alt="Buka Aplikasi"></a>
<a href="https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk"><img src="gambar-readme/tombol-unduh-apk.png" height="46" alt="Unduh APK"></a>

</div>

> [!WARNING]
> **Dompetku masih dalam tahap pengembangan.** Tampilan dan fiturnya akan sering berubah, dan pembaruan akan sering muncul. Tekan **Perbarui** di Beranda untuk memakai versi terbaru. Catatan Anda tetap tersimpan.

## Fitur

### Pantau keuangan

<img src="gambar-readme/halaman-beranda.png" width="310" align="right" alt="Halaman Beranda">

- Beberapa dompet sekaligus: tunai, bank, dan dompet digital
- Grafik saldo, arus kas, dan pengeluaran
- Widget yang susunannya dapat diatur sendiri
- Pencarian menurut tanggal, dompet, kategori, dan label

<br clear="both">

### Catat dengan cepat

<img src="gambar-readme/formulir-transaksi.png" width="310" align="right" alt="Formulir transaksi yang terisi otomatis">

- Tulis atau ucapkan satu kalimat, formulir langsung terisi
- Catat otomatis dari notifikasi bank, melalui aplikasi Android
- Hitung nominal langsung di papan angka

<br clear="both">

### Pindai nota

Tidak perlu mengetik isi nota satu per satu. Dompetku membaca tulisan pada foto nota (OCR), lalu mengisi item, harga, dan totalnya.

1. **Foto notanya.** Tekan **Pindai Nota** di Beranda, lalu ambil foto atau pilih dari galeri.
2. **Periksa hasilnya.** Jumlah semua item dicocokkan dengan total pada nota. Jika berbeda, muncul tanda **Perlu Diperiksa**.
3. **Simpan.** Tekan **Lanjutkan** untuk transaksi biasa, atau **Split Bill** untuk membaginya dengan teman.

<p align="center">
<img src="gambar-readme/pindai-nota.png" width="310" alt="Halaman saat nota dipindai">
<img src="gambar-readme/hasil-pindai.png" width="310" alt="Hasil pindai nota yang utuh">
</p>

Foto dibaca langsung di ponsel dan tidak dikirim ke layanan pembaca nota mana pun. Hasil terbaik didapat dari nota yang rata, terang, dan tidak buram.

### Bagi tagihan dengan split bill

Catat satu tagihan, lalu tentukan bagian setiap orang. Teman tidak harus memakai Dompetku.

| Cara membagi | Cocok untuk | Cara kerja |
|---|---|---|
| **Sama Rata** | Patungan | Total dibagi rata ke semua peserta |
| **Per Item** | Makan bersama, pesanan berbeda | Tekan nama, lalu centang item yang dibeli |
| **Bagi Manual** | Pembagian khusus | Isi sendiri nominal setiap orang |

<p align="center">
<img src="gambar-readme/cara-membagi.png" width="310" alt="Formulir split bill dengan pilihan cara membagi">
<img src="gambar-readme/pilih-item-split-bill.png" width="310" alt="Popup memilih item setiap orang">
</p>

- Satu item dapat dibagi beberapa orang, termasuk jumlahnya.
- Biaya tambahan dan diskon ikut dihitung.
- Utang dan piutang tercatat otomatis, dan terlihat siapa yang belum mengganti.
- Teman yang memakai Dompetku dapat menerima tagihan yang sama di ponselnya.

### Nota yang rapi dan lengkap

Setiap transaksi dapat dibuka kembali dalam bentuk nota: item, jumlah, harga, dompet yang dipakai, dan waktunya. Pada nota split bill, tekan nama seseorang untuk melihat rincian belanjanya.

<p align="center">
<img src="gambar-readme/nota-split-bill.png" width="310" alt="Nota split bill yang utuh">
<img src="gambar-readme/nota-transaksi.png" width="310" alt="Nota transaksi yang utuh">
</p>

### Rencanakan pengeluaran

<img src="gambar-readme/halaman-anggaran.png" width="310" align="right" alt="Halaman anggaran">

- Batas belanja mingguan dan bulanan
- Target tabungan dan pengingat tagihan rutin
- Kelompok Must, Need, dan Want

<br clear="both">

### Nyaman dan aman

<img src="gambar-readme/beranda-tema-gelap.png" width="310" align="right" alt="Beranda dalam tema gelap">

- Tema terang dan gelap
- Kunci dengan PIN atau sidik jari
- Saldo dapat disembunyikan
- Ekspor dan impor CSV, termasuk dari Wallet by BudgetBakers

<br clear="both">

<sub>Nama dan nominal pada gambar hanya contoh.</sub>

## Mulai Menggunakan

1. **Pasang aplikasinya.** Unduh [Dompetku.apk](https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk), buka berkasnya, lalu izinkan pemasangan.
2. **Masuk dengan Google.** Setujui izin yang diminta agar catatan dapat disimpan di Drive Anda.
3. **Tambahkan dompet** beserta saldo awalnya, lalu tekan **+** untuk mencatat transaksi pertama.

Membutuhkan Android 7.0 atau lebih baru dan Google Chrome.

<details>
<summary><b>Memasang tanpa APK</b></summary>

<br>

Buka [jnfd-cde.github.io/dompetku](https://jnfd-cde.github.io/dompetku/) di Chrome, tekan **⋮**, lalu pilih **Tambahkan ke layar utama** atau **Instal aplikasi**. Semua fitur tersedia, kecuali pencatatan dari notifikasi.

</details>

<details>
<summary><b>Contoh kalimat untuk mencatat</b></summary>

<br>

**Pengeluaran**

```
Nasi Pecel Bu Ana 11k
Es Kopi 15k di Kopi Kulo
```

**Split bill**

```
Makan Siang 24k bareng Budi
```

</details>

## Data dan Privasi

- **Data milik Anda.** Catatan disimpan di ponsel lebih dulu, lalu dikirim ke Google Sheets di akun Anda saat ada internet.
- **Tanpa server.** Pembuat aplikasi tidak menyimpan dan tidak dapat melihat catatan Anda.
- **Izin terbatas.** Aplikasi hanya dapat membuka file yang dibuatnya atau yang Anda pilih sendiri di Google Drive.
- **Berbagi seperlunya.** Teman yang terhubung hanya menerima tagihan, utang, dan grup bersama. Dompet, transaksi pribadi, dan lokasi tidak dibagikan.
- **Tanpa iklan.** Data tidak dijual kepada siapa pun.

Selengkapnya ada di [Kebijakan Privasi](https://jnfd-cde.github.io/dompetku/privasi.html).

> [!IMPORTANT]
> Jangan menghapus data aplikasi atau data Chrome sebelum catatan tersinkron. Data di ponsel tidak dienkripsi, jadi gunakan juga kunci layar.

## Pertanyaan Umum

<details>
<summary><b>Fitur apa yang memerlukan internet?</b></summary>

<br>

Masuk akun, sinkronisasi, peta, pengenalan suara, dan pemakaian pertama pemindai nota. Pencatatan lainnya tetap berjalan tanpa internet.

</details>

<details>
<summary><b>Apakah pembaruan menghapus data?</b></summary>

<br>

Tidak. Tekan **Perbarui** di Beranda saat versi baru tersedia. Catatan Anda tetap tersimpan.

</details>

<details>
<summary><b>Mengapa muncul tombol Perbarui Izin?</b></summary>

<br>

Izin Google berlaku sekitar satu jam dan biasanya diperpanjang otomatis. Jika tombolnya muncul, tekan satu kali.

</details>

<details>
<summary><b>Apakah tersedia untuk iPhone?</b></summary>

<br>

Dompetku dirancang dan diuji untuk Android. Alamatnya dapat dibuka di Safari, tetapi belum dijamin semua fitur berjalan.

</details>

<details>
<summary><b>Bagaimana cara menghapus data dan mencabut izin?</b></summary>

<br>

Hapus data melalui menu **Akun** di aplikasi, atau hapus filenya di Google Drive. Izin dapat dicabut melalui [pengaturan akun Google](https://myaccount.google.com/permissions).

</details>

## Informasi Teknis

Dompetku adalah aplikasi web (PWA) yang dibuat dengan HTML, CSS, dan JavaScript tanpa framework. Versi Android memakai Trusted Web Activity.

<details>
<summary><b>Teknologi yang digunakan</b></summary>

<br>

- **IndexedDB** untuk penyimpanan di ponsel
- **Service worker** untuk penggunaan tanpa internet
- **Google Drive API** dan **Google Sheets API** untuk sinkronisasi, dengan izin `drive.file`
- **Tesseract.js** untuk membaca nota
- **OpenStreetMap** untuk peta

</details>

<details>
<summary><b>Susunan file</b></summary>

<br>

- `index.html`: seluruh aplikasi
- `sw.js`: penggunaan tanpa internet dan pembaruan versi
- `manifest.webmanifest`: nama, warna, dan ikon aplikasi
- `masuk.html`, `pilih.html`: masuk dengan Google dan pemilihan file bersama
- `ocr/`: pembaca nota
- `Dompetku.apk`: aplikasi Android
- `privasi.html`: kebijakan privasi
- `ikon/`: logo aplikasi
- `gambar-readme/`: gambar untuk halaman ini

</details>

<details>
<summary><b>Kredit</b></summary>

<br>

- Ikon dari [Phosphor Icons](https://phosphoricons.com) (MIT)
- Huruf [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) (SIL Open Font License)
- Pembaca nota [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0)
- Peta © kontributor [OpenStreetMap](https://www.openstreetmap.org/copyright)

</details>

## Inspirasi

Dompetku terinspirasi dari dua aplikasi buatan BudgetBakers, yaitu [Wallet](https://budgetbakers.com) untuk pencatatan keuangan dan [ShareCost](https://budgetbakers.com/en/products/sharecost/) untuk pembagian tagihan. Dompetku menggabungkan kedua kebutuhan tersebut dalam satu aplikasi berbahasa Indonesia.

Dompetku dikembangkan secara mandiri, dengan kode dan desain sendiri. Aplikasi ini tidak berafiliasi dengan, tidak didukung oleh, dan bukan produk resmi BudgetBakers. Nama Wallet, ShareCost, dan BudgetBakers adalah milik pemegang haknya.

## Lisensi

Hak Cipta © 2026 [JNFD-cde](https://github.com/JNFD-cde). Semua hak dilindungi.

Aplikasi ini gratis untuk keperluan pribadi. Menyalin, mengubah, atau menyebarkan ulang kodenya memerlukan izin tertulis. Lihat [LICENSE.md](LICENSE.md).
