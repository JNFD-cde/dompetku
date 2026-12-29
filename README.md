<div align="center">

<img src="gambar/banner.png" alt="Dompetku: catat keuangan dan bagi tagihan dengan mudah">

<br>

Aplikasi pencatat keuangan dan split bill berbahasa Indonesia untuk Android.<br>
Dapat digunakan tanpa internet, dan datanya tersimpan di Google Drive Anda sendiri.

<a href="https://jnfd-cde.github.io/dompetku/"><img src="gambar/tombol-buka.png" height="46" alt="Buka Aplikasi"></a>
<a href="https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk"><img src="gambar/tombol-unduh.png" height="46" alt="Unduh APK"></a>

</div>

## Fitur

### Pantau keuangan

<img src="gambar/tampilan-beranda.png" width="310" align="right" alt="Halaman Beranda">

- Beberapa dompet sekaligus: tunai, bank, dan dompet digital
- Grafik saldo, arus kas, dan pengeluaran
- Widget yang susunannya dapat diatur sendiri
- Pencarian menurut tanggal, dompet, kategori, dan label

<br clear="both">

### Catat dengan cepat

<img src="gambar/tampilan-catat.png" width="310" align="right" alt="Formulir transaksi yang terisi otomatis">

- Tulis atau ucapkan satu kalimat, formulir langsung terisi
- Pindai nota dengan kamera, dibaca langsung di ponsel
- Catat otomatis dari notifikasi bank, melalui aplikasi Android
- Hitung nominal langsung di papan angka

<br clear="both">

### Bagi tagihan

<img src="gambar/tampilan-item.png" width="310" align="right" alt="Popup memilih item setiap orang">

- **Sama Rata:** total dibagi rata
- **Per Item:** centang yang dibeli setiap orang
- **Bagi Manual:** isi sendiri nominalnya
- Biaya tambahan dan diskon ikut dihitung

<br clear="both">

### Lacak utang piutang

<img src="gambar/tampilan-detail.png" width="310" align="right" alt="Halaman detail split bill">

- Utang dan piutang dihitung otomatis dari setiap tagihan
- Terlihat siapa yang sudah dan belum mengganti
- Teman tidak harus memakai Dompetku
- Teman yang memakainya dapat menerima tagihan bersama

<br clear="both">

### Rencanakan pengeluaran

<img src="gambar/tampilan-anggaran.png" width="310" align="right" alt="Halaman anggaran">

- Batas belanja mingguan dan bulanan
- Target tabungan dan pengingat tagihan rutin
- Kelompok Must, Need, dan Want

<br clear="both">

### Nyaman dan aman

<img src="gambar/tampilan-gelap.png" width="310" align="right" alt="Beranda dalam tema gelap">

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
- `gambar/`: gambar untuk halaman ini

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
