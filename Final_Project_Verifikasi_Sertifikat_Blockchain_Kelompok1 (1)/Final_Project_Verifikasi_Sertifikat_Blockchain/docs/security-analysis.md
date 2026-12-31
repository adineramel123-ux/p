# Analisis Keamanan
| Ancaman | Dampak | Mitigasi |
|---|---|---|
| Akun owner dicuri | Penerbitan/pencabutan tidak sah | onlyOwner; pengembangan: multisig |
| Hash salah | Dokumen sah gagal diverifikasi | Algoritma dan encoding hashing harus konsisten |
| ID duplikat | Catatan bentrok | Kontrak menolak ID yang pernah dipakai |
| Data pribadi bocor | Privasi terganggu | Simpan hash saja; file dan identitas tetap off-chain |
| File off-chain hilang | Dokumen tidak tersedia | Backup dan disaster recovery |
| Salah pencabutan | Sertifikat valid menjadi revoked | Review admin dan audit event |
| Kesalahan kontrak | Integritas sistem terganggu | Test otomatis dan audit independen sebelum produksi |

Kontrak ini prototipe akademik, belum diaudit secara profesional, dan tidak boleh digunakan untuk data kampus produksi sebelum pengujian, tata kelola kunci, dan perlindungan data disiapkan.
