<div align="center">

<img src="icon-512.png" width="96" alt="Logo Dompetku">

# Dompetku

Aplikasi pencatat keuangan pribadi dan split bill untuk Android.<br>
Dapat digunakan tanpa internet, dan datanya tersimpan di Google Drive milik Anda sendiri.

**[Buka Aplikasi](https://jnfd-cde.github.io/dompetku/)** · **[Unduh APK](https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk)** · **[Kebijakan Privasi](https://jnfd-cde.github.io/dompetku/privasi.html)**

</div>

![Tampilan Dompetku](tampilan.png)

<sub>Nama dan nominal pada gambar hanya contoh.</sub>

## Daftar Isi

- [Tentang](#tentang)
- [Fitur](#fitur)
- [Cara Memasang](#cara-memasang)
- [Cara Menggunakan](#cara-menggunakan)
- [Cara Kerja Data](#cara-kerja-data)
- [Privasi dan Keamanan](#privasi-dan-keamanan)
- [Teknologi](#teknologi)
- [Susunan File](#susunan-file)
- [Memasang Versi Sendiri](#memasang-versi-sendiri)
- [Pertanyaan Umum](#pertanyaan-umum)
- [Kredit](#kredit)

## Tentang

Dompetku mencatat pemasukan, pengeluaran, utang, dan tagihan bersama dalam satu aplikasi berbahasa Indonesia. Setiap catatan disimpan lebih dulu di ponsel, lalu dikirim ke Google Sheets di akun Anda saat internet tersedia.

Aplikasi ini tidak memiliki server penyimpanan sendiri. Pembuat aplikasi tidak dapat melihat catatan Anda.

## Fitur

### Mencatat transaksi

- **Pengeluaran, pemasukan, dan transfer** antardompet, lengkap dengan kategori, label, catatan, foto nota, dan lokasi.
- **Tulis atau ucapkan satu kalimat**, misalnya `Nasi Pecel Bu Ana 11k`, lalu formulir terisi otomatis.
- **Pindai nota.** Foto nota dibaca langsung di ponsel, dan hasilnya dapat diperiksa sebelum disimpan.
- **Rincian item** dengan jumlah, satuan, dan harga satuan.
- **Papan angka dengan kalkulator** untuk menghitung nominal langsung di formulir.
- **Catat dari notifikasi** bank dan dompet digital, melalui aplikasi Android.

### Split bill dan utang

| Cara membagi | Penjelasan |
| --- | --- |
| **Sama Rata** | Total dibagi rata untuk semua peserta. |
| **Per Item** | Pilih item yang dibeli setiap orang, termasuk jumlahnya. |
| **Bagi Manual** | Isi sendiri nominal setiap orang. |

- Biaya tambahan dan diskon ikut dihitung dalam pembagian.
- Utang dan piutang dihitung otomatis dari setiap tagihan.
- Tersedia grup untuk orang yang sering berbagi tagihan.
- Teman tidak harus memakai Dompetku. Teman yang memakainya dapat diundang agar tagihan bersama ikut tersinkron.

### Merencanakan dan memantau

- **Beberapa dompet** sekaligus, misalnya tunai, bank, dan dompet digital.
- **Anggaran** mingguan atau bulanan, **target tabungan**, dan **tagihan rutin**.
- **Grafik di Beranda** untuk saldo, arus kas, dan pengeluaran. Susunannya dapat diatur sendiri.
- **Kelompok Must, Need, dan Want** untuk melihat sifat pengeluaran.
- **Pencarian dan filter** menurut tanggal, dompet, kategori, dan label.

### Kenyamanan

- Tema terang dan gelap.
- Kunci aplikasi dengan PIN, dan sidik jari pada ponsel yang mendukung.
- Tombol untuk menyembunyikan saldo.
- Ekspor dan impor CSV, termasuk data dari Wallet by BudgetBakers.
- Pembaruan aplikasi langsung dari Beranda.

## Cara Memasang

### Pilihan 1: aplikasi Android (APK)

Cocok jika Anda ingin transaksi dibaca otomatis dari notifikasi.

1. Unduh [Dompetku.apk](https://github.com/JNFD-cde/dompetku/raw/main/Dompetku.apk).
2. Buka berkasnya, lalu izinkan pemasangan jika diminta.
3. Buka **Dompetku** dari layar utama.

Kebutuhan: Android 7.0 atau lebih baru, dan Google Chrome.

### Pilihan 2: dari Chrome

Cocok jika Anda tidak ingin memasang APK. Pembacaan notifikasi tidak tersedia pada pilihan ini.

1. Buka [jnfd-cde.github.io/dompetku](https://jnfd-cde.github.io/dompetku/) di Chrome.
2. Tekan **⋮**, lalu pilih **Tambahkan ke layar utama** atau **Instal aplikasi**.

## Cara Menggunakan

1. Tekan **Masuk dengan Google**, lalu setujui izinnya.
2. Tambahkan dompet beserta saldo awalnya.
3. Tekan **+** untuk mencatat transaksi pertama.

**Contoh kalimat yang dapat ditulis atau diucapkan**

| Kalimat | Hasil |
| --- | --- |
| `Nasi Pecel Bu Ana 11k` | Pengeluaran Rp11.000 di Bu Ana |
| `Es Kopi 15k di Kopi Kulo` | Pengeluaran Rp15.000 di Kopi Kulo |
| `Makan Siang 24k bareng Budi` | Split bill Rp24.000 dengan Budi |

**Membagi tagihan**

1. Buka **Split Bill**, lalu tekan **Split Bill Baru**.
2. Isi nominal atau tambahkan item.
3. Pilih pembayaran, kategori, dan peserta.
4. Tekan **Pilih** pada **Cara Membagi**, lalu tekan **Simpan**.

Panduan lengkap setiap fitur tersedia di menu **Bantuan** dalam aplikasi.

## Cara Kerja Data

```mermaid
flowchart LR
    A[Anda mencatat transaksi] --> B[(Penyimpanan ponsel)]
    B -->|saat ada internet| C[(Google Sheets Anda)]
    B -->|tagihan bersama saja| D[(File bersama teman)]
    D --> E[Aplikasi teman]
```

- Catatan selalu disimpan di ponsel lebih dulu, sehingga aplikasi tetap dapat digunakan tanpa internet.
- Setiap pengguna memiliki spreadsheet sendiri di Google Drive masing-masing.
- Satu file bersama dibuat untuk setiap teman yang terhubung.

> [!IMPORTANT]
> Jangan menghapus data aplikasi atau data Chrome sebelum catatan tersinkron. Tab `_data` di spreadsheet adalah data utama dan tidak boleh diubah.

**Yang memerlukan internet:** masuk akun, sinkronisasi, peta, pengenalan suara, dan pemakaian pertama pemindai nota.

## Privasi dan Keamanan

| Hal | Penjelasan |
| --- | --- |
| **Izin Google Drive** | Hanya file yang dibuat aplikasi ini atau yang Anda pilih sendiri. File lain tidak dapat dibuka. |
| **Yang dibagikan ke teman** | Hanya tagihan, utang, dan grup bersama. Dompet, transaksi pribadi, dan lokasi tidak dibagikan. |
| **Foto nota** | Dibaca di ponsel, tidak dikirim ke layanan pembaca gambar. |
| **Notifikasi** | Dibaca oleh aplikasi Android yang tidak memiliki izin internet. |
| **Iklan dan penjualan data** | Tidak ada. |

> [!NOTE]
> Kunci aplikasi mencegah orang lain membuka Dompetku, tetapi data di ponsel tidak dienkripsi. Gunakan juga kunci layar ponsel.

Selengkapnya ada di [Kebijakan Privasi](https://jnfd-cde.github.io/dompetku/privasi.html).

## Teknologi

- **Aplikasi web (PWA)** dengan HTML, CSS, dan JavaScript tanpa framework.
- **IndexedDB** untuk penyimpanan di ponsel, dan **service worker** untuk penggunaan tanpa internet.
- **Google Drive API** dan **Google Sheets API** untuk sinkronisasi, dengan izin `drive.file`.
- **Tesseract.js** untuk membaca nota.
- **OpenStreetMap** untuk peta.
- **Trusted Web Activity** untuk aplikasi Android.
- **GitHub Pages** sebagai tempat aplikasi.

## Susunan File

| File | Kegunaan |
| --- | --- |
| `index.html` | Seluruh aplikasi: tampilan, gaya, dan logika |
| `sw.js` | Penggunaan tanpa internet dan pembaruan versi |
| `manifest.webmanifest` | Nama, warna, dan ikon saat dipasang |
| `masuk.html`, `pilih.html` | Masuk dengan Google dan pemilihan file bersama |
| `privasi.html` | Kebijakan privasi |
| `ocr-*.js`, `ocr-data.json` | Pembaca nota |
| `Dompetku.apk` | Aplikasi Android |
| `icon-*.png` | Ikon aplikasi |
| `tampilan.png` | Gambar pada halaman ini |

## Memasang Versi Sendiri

Bagian ini hanya untuk pengembang yang ingin menjalankan salinannya sendiri.

1. Salin repository ini, lalu aktifkan **Settings > Pages** dari branch `main`.
2. Buat proyek di [Google Cloud Console](https://console.cloud.google.com), lalu aktifkan Google Drive API, Google Sheets API, dan Google Picker API.
3. Buat **OAuth Client ID** berjenis *Web application* dengan alamat GitHub Pages Anda. Alamat pengalihannya adalah `masuk.html`.
4. Buat **API key** yang dibatasi untuk alamat tersebut.
5. Ganti Client ID dan API key di `index.html` dengan milik Anda.

> [!WARNING]
> Jangan pernah mengunggah *Client secret*, spreadsheet, atau file cadangan ke repository publik.

`index.html` memakai kebijakan keamanan (CSP) yang mencocokkan isi skripnya. Jika skrip diubah, nilai hash `sha256` di dalamnya juga harus dihitung ulang.

## Pertanyaan Umum

<details>
<summary><b>Apakah tersedia untuk iPhone?</b></summary>

Dompetku dirancang dan diuji untuk Android. Alamatnya dapat dibuka di Safari, tetapi belum dijamin semua fitur berjalan.
</details>

<details>
<summary><b>Mengapa muncul "Perbarui Izin"?</b></summary>

Izin Google berlaku sekitar satu jam dan biasanya diperpanjang otomatis. Jika tombolnya muncul di Beranda, tekan satu kali.
</details>

<details>
<summary><b>Apakah pembaruan menghapus data?</b></summary>

Tidak. Tekan **Perbarui** di Beranda saat versi baru tersedia. Data tetap tersimpan.
</details>

<details>
<summary><b>Bagaimana cara menghapus data dan mencabut izin?</b></summary>

Hapus data melalui menu **Akun** di aplikasi atau hapus filenya di Google Drive. Cabut izin melalui [pengaturan akun Google](https://myaccount.google.com/permissions).
</details>

## Kredit

- Ikon: [Phosphor Icons](https://phosphoricons.com) (MIT)
- Huruf: [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) (SIL Open Font License)
- Pembaca nota: [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0)
- Peta: © kontributor [OpenStreetMap](https://www.openstreetmap.org/copyright)

---

<div align="center">

Dibuat oleh [JNFD-cde](https://github.com/JNFD-cde).

</div>
