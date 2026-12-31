# Final Project — Sistem Verifikasi Sertifikat Akademik Berbasis Blockchain

**Nama:** Rafli Juan Lauda Al Faiq · **NIM:** 6623600069 · **Kelas:** 7A · **Kelompok:** 1  
**Anggota kelompok:**\n1. Rafli Juan Lauda Al Faiq — 6623600069\n2. M Fiqih Ainurohman — 6623600016\n3. Abrori Musafic Al-Rasyid — 6623600065

## Latar belakang dan tujuan
Proyek ini membuat registry integritas sertifikat. Smart contract menyimpan hash dokumen, alamat penerbit, waktu penerbitan, dan status pencabutan. File asli dan data pribadi tetap disimpan off-chain. Tujuan proyek adalah menerapkan transaksi blockchain, fungsi baca, pengujian otomatis, dan analisis keamanan.

## Arsitektur
Admin kampus → smart contract `CertificateRegistry` → blockchain lokal. Dokumen asli berada pada penyimpanan kampus off-chain. Verifier menghitung hash file dengan metode yang sama lalu memanggil fungsi verifikasi.

## Fungsi kontrak
| Fungsi | Jenis | Kegunaan |
|---|---|---|
| issueCertificate | write | Mencatat sertifikat baru |
| revokeCertificate | write | Mencabut sertifikat |
| verifyCertificate | read | Memeriksa hash dan status |
| getCertificate | read | Membaca metadata |
| transferOwnership | write | Memindahkan hak admin |

## Menjalankan proyek
Prasyarat: Node.js LTS dan npm.
```bash
npm install
npx hardhat compile
npx hardhat test
```
Terminal pertama:
```bash
npx hardhat node
```
Terminal kedua:
```bash
npx hardhat run scripts/deploy.js --network localhost
```
Gunakan akun lokal Hardhat saja. Jangan memakai private key atau aset kripto pribadi.

## Pengujian
Tersedia 15 test case otomatis pada `test/CertificateRegistry.js`: owner, penerbitan, akses non-owner, input kosong, ID duplikat, verifikasi hash cocok/tidak cocok, ID tidak dikenal, pencabutan, pencabutan berulang, dan transfer ownership. Hasil aktual harus dibuktikan dengan menjalankan `npm test`; jangan mengklaim lulus sebelum dijalankan.

## Analisis keamanan
1. **Access control:** hanya owner dapat menulis. Risiko owner key dicuri/hilang; pengembangan lanjutan dapat memakai multisig.
2. **Privasi:** jangan menyimpan nama, NIM, nilai, NIK, atau PDF di blockchain.
3. **Integritas:** hashing dan encoding harus sama pada saat issue dan verify.
4. **Duplikasi:** ID yang sudah terdaftar ditolak.
5. **Pencabutan:** status revoked membuat verifikasi aktif menjadi false; riwayat tetap ada.
6. **Ketersediaan:** blockchain tidak menggantikan backup dokumen off-chain.
7. **Batasan:** prototipe akademik, belum diaudit, belum siap produksi.

## Demo
Compile → test → jalankan node lokal → deploy → issue sertifikat → verifikasi hash benar → verifikasi hash salah → revoke → verifikasi ulang → tunjukkan transaksi non-owner ditolak.

## Checklist pengumpulan
- [ ] Isi identitas anggota 2–3 orang.
- [ ] Jalankan compile dan test; simpan screenshot output aktual.
- [ ] Deploy lokal; simpan alamat kontrak dari output aktual.
- [ ] Buat repository GitHub dan push source code.
- [ ] Tambahkan dokumentasi, video/demo, dan pembagian kontribusi berdasarkan kerja nyata.
