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

Lihat saldo semua dompet, arus kas, dan grafik pengeluaran dari Beranda. Susunan widgetnya dapat diatur sendiri.

<p align="center">
<img src="gambar-readme/halaman-beranda.png" width="400" alt="Kartu dompet dan daftar dompet dalam satu layar">
<img src="gambar-readme/grafik.png" width="400" alt="Grafik struktur pengeluaran dan arus kas">
</p>

### Catat dengan cepat

Ucapkan atau tulis satu kalimat, lalu formulirnya terisi sendiri dan siap disimpan. Pada aplikasi Android, transaksi juga dapat dicatat dari notifikasi bank setelah Anda menyetujuinya.

<p align="center">
<img src="gambar-readme/formulir-transaksi.png" width="400" alt="Ucapan Es kopi 15 ribu di Kopi Kulo menjadi transaksi">
<img src="gambar-readme/notifikasi.png" width="400" alt="Notifikasi pembayaran bank menjadi transaksi">
</p>

### Pindai nota

Dompetku membaca tulisan pada foto nota (OCR), lalu mengisi item, harga, dan totalnya. Foto dibaca langsung di ponsel, dan hasil terbaik didapat dari nota yang rata, terang, dan tidak buram.

<p align="center">
<img src="gambar-readme/pindai-nota.png" width="400" alt="Foto nota yang sedang dipindai">
<img src="gambar-readme/hasil-pindai.png" width="400" alt="Hasil pindai nota yang siap diperiksa">
</p>

1. Tekan **Pindai Nota** di Beranda, lalu ambil foto atau pilih dari galeri.
2. Periksa hasilnya. Tanda **Perlu Diperiksa** muncul jika jumlah item berbeda dengan total pada nota.
3. Tekan **Lanjutkan** untuk transaksi biasa, atau **Split Bill** untuk membaginya.

### Bagi tagihan

Catat satu tagihan, lalu tentukan bagian setiap orang. Biaya tambahan dan diskon ikut dihitung, dan teman tidak harus memakai Dompetku.

<p align="center">
<img src="gambar-readme/cara-membagi.png" width="400" alt="Tiga cara membagi tagihan: Sama Rata, Per Item, dan Bagi Manual">
<img src="gambar-readme/pilih-item-split-bill.png" width="400" alt="Memilih item yang dibeli setiap orang">
</p>

### Simpan sebagai nota

Setiap transaksi dapat dibuka kembali dalam bentuk nota. Pada nota split bill, tekan nama seseorang untuk melihat rincian belanjanya.

<p align="center">
<img src="gambar-readme/nota-split-bill.png" width="400" alt="Nota split bill">
<img src="gambar-readme/nota-transaksi.png" width="400" alt="Nota transaksi">
</p>

### Rencanakan dan ingat

Atur batas belanja mingguan atau bulanan, target tabungan, dan pengingat tagihan rutin. Utang piutang dari split bill tercatat otomatis.

<p align="center">
<img src="gambar-readme/halaman-anggaran.png" width="400" alt="Batas anggaran dan target tabungan">
<img src="gambar-readme/utang-piutang.png" width="400" alt="Daftar utang piutang yang belum lunas">
</p>

### Nyaman dan aman

Pilih tema terang atau gelap, sembunyikan saldo, dan kunci aplikasi dengan PIN atau sidik jari. Data dapat diekspor dan diimpor sebagai CSV, termasuk dari Wallet by BudgetBakers.

<p align="center">
<img src="gambar-readme/beranda-tema-gelap.png" width="400" alt="Grafik dalam tema terang dan gelap">
<img src="gambar-readme/privasi.png" width="400" alt="Data tersimpan di ponsel dan Google Drive Anda">
</p>

<sub>Nama dan nominal pada gambar hanya contoh.</sub>

## Mulai Menggunakan

1. **Pasang aplikasinya.** Unduh [Dompetku.apk](https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk), buka berkasnya, lalu izinkan pemasangan.
2. **Masuk dengan Google.** Setujui izin yang diminta agar catatan dapat disimpan di Drive Anda.
3. **Tambahkan dompet** beserta saldonya, lalu tekan **+** untuk mencatat transaksi pertama.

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
