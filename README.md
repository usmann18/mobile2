# Belajar Expo – Pemrograman Perangkat Mobile 2

Repo ini berisi **project praktikum dan pembelajaran mobile programming** untuk mata kuliah **Pemrograman Perangkat Mobile 2**, menggunakan **React Native** dengan bantuan **Expo**.

Project ini dirancang agar mahasiswa bisa belajar dari dasar sampai menengah, mulai dari tampilan aplikasi, navigasi, component, state management sederhana, CRUD data lokal, login UI, hingga integrasi database cloud menggunakan **Supabase**.

---

# Isi Pembelajaran di Dalam Project

Di dalam repo ini terdapat beberapa materi praktik utama:

## Praktikum 2 – Functional Component

Materi yang dipelajari:

- Membuat component React Native
- Functional Component
- Props
- Reusable Component
- Styling Component
- Event Button
- useState

Contoh component:

- Header
- Card
- Custom Button
- Counter
- Hello Functional

---

## Praktikum 3 – CRUD + Login + Logout

Materi yang dipelajari:

- Form Input
- Menambah Data
- Menampilkan Data
- Edit Data
- Hapus Data
- Modal Form
- Alert Confirmation
- Pagination
- Halaman Login
- Logout Confirmation

---

## Integrasi Cloud Database

Menggunakan **Supabase** sebagai backend online.

Materi:

- Koneksi database cloud
- Menampilkan data mahasiswa
- Refresh data
- Konsep API database modern

---

# Alur Aplikasi

Saat aplikasi pertama kali dibuka:

### 1. Halaman Login

User mengisi:

- Email / NIM
- Password

Lalu tekan tombol **Masuk**

### 2. Masuk ke Halaman Utama (Tabs)

Terdapat menu:

| Tab | Fungsi |
|-----|--------|
| Home | Halaman utama |
| Explore | Contoh halaman expo |
| Praktikum | Materi component |
| Modul | CRUD mahasiswa |
| Cloud | Data dari Supabase |
| Logout | Keluar aplikasi |

---

# Tampilan Modul CRUD

Pada tab **Modul**, tersedia fitur:

## Tambah Mahasiswa

Input data:

- NIM
- Nama
- Prodi
- Kelas

## Edit Data

Mengubah data mahasiswa.

## Hapus Data

Menghapus data dengan konfirmasi.

## Pagination

Menampilkan data per halaman agar rapi.

---

# Cloud Database Supabase

Pada tab **Cloud**, data mahasiswa diambil langsung dari database online.

Contoh tabel:

- id
- nim
- nama
- prodi
- kelas

Fitur:

- Load data otomatis
- Tombol refresh
- Pull to refresh

---

# Teknologi Yang Digunakan

| Teknologi | Fungsi |
|----------|--------|
| Expo | Framework React Native |
| React Native | Membuat aplikasi Android/iOS |
| TypeScript | JavaScript modern |
| Expo Router | Navigasi aplikasi |
| Supabase | Backend cloud database |
| Node.js | Menjalankan project |

---

# Cara Install dan Menjalankan

## 1. Clone Repository

```bash
git clone https://github.com/usmann18/expo-pemrograman-perangkat-mobile2.git
cd expo-pemrograman-perangkat-mobile2