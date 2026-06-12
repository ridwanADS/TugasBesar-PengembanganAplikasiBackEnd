# GigTix - Platform Acara Musik & Gigs

Platform web untuk menampilkan, mengelola, dan menyimpan acara musik/gigs komunitas lokal.  
Dibangun menggunakan arsitektur REST API (Backend) dan Single Page Application (Frontend).

---

## Anggota Kelompok

| No | Nama | NPM |
|----|------|-----|
| 1 | Ridwan Ady Saputra | 5230411355 |
| 2 | Rendi Praseptiawan | 5230411377 |
| 3 | Adiansyach Fattahilah | 5230411335 |
| 4 | Zerrymia Tobing | 5230411363 |

**Mata Kuliah:** Pengembangan Aplikasi Back-End  
**Semester:** 6

---

## Deskripsi Project

GigTix adalah aplikasi web yang memungkinkan pengguna untuk menjelajahi acara musik, konser, dan gigs komunitas lokal. Aplikasi ini memiliki fitur:

- **Autentikasi** - Register dan Login menggunakan JSON Web Token (JWT)
- **CRUD Acara** - Admin dapat menambah, melihat, mengedit, dan menghapus acara (termasuk upload poster)
- **Eksplorasi Acara** - Pengunjung dapat melihat daftar acara yang tersedia
- **Sistem Bookmark** - User yang sudah login dapat menyimpan acara favorit

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Express.js (Node.js) |
| Database | MySQL |
| ORM | Sequelize |
| Autentikasi | JSON Web Token (JWT) + bcryptjs |
| Frontend | HTML, CSS (Tailwind CSS), Vanilla JavaScript |
| HTTP Client | Fetch API |
| File Upload | Multer |

---

## Struktur Database (3 Tabel)

| Tabel | Keterangan |
|-------|------------|
| `users` | Data pengguna (nama, email, password, role) |
| `events` | Data acara musik (judul, deskripsi, tanggal, lokasi, poster) |
| `bookmarks` | Relasi antara user dan event yang disimpan |

---

## API Endpoints

### Authentication

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/api/auth/register` | Tidak | Registrasi user baru |
| POST | `/api/auth/login` | Tidak | Login dan mendapatkan JWT token |

### Events (CRUD)

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| GET | `/api/events` | Tidak | Mengambil semua data acara |
| GET | `/api/events/:id` | Tidak | Mengambil detail satu acara |
| POST | `/api/events` | Admin | Menambah acara baru |
| PUT | `/api/events/:id` | Admin | Mengedit data acara |
| DELETE | `/api/events/:id` | Admin | Menghapus acara |

### Bookmarks

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| GET | `/api/bookmarks` | User | Mengambil daftar bookmark user |
| POST | `/api/bookmarks` | User | Menyimpan acara ke bookmark |
| DELETE | `/api/bookmarks/:eventId` | User | Menghapus bookmark |

---

## Cara Menjalankan

### 1. Clone Repository

```bash
git clone <URL_REPOSITORY>
cd coding
```

### 2. Setup Database

Pastikan MySQL sudah berjalan (misalnya melalui Laragon). Buat database:

```sql
CREATE DATABASE gigtix_db;
```

### 3. Konfigurasi Environment

Edit file `backend/.env` sesuai konfigurasi database:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=gigtix_db
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### 4. Install Dependencies

```bash
cd backend
npm install
```

### 5. Jalankan Server

```bash
npm start
```

Server akan berjalan di: `http://localhost:5000`

### 6. Membuat Akun Admin

Register akun terlebih dahulu melalui web, kemudian ubah role di database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'email_admin@mail.com';
```

---

## Dependencies (NPM)

```json
{
  "express": "^5.2.1",
  "sequelize": "^6.37.8",
  "mysql2": "^3.22.5",
  "jsonwebtoken": "^9.0.3",
  "bcryptjs": "^3.0.3",
  "multer": "^2.1.1",
  "cors": "^2.8.6",
  "dotenv": "^17.4.2"
}
```

| Package | Fungsi |
|---------|--------|
| `express` | Framework backend untuk REST API |
| `sequelize` | ORM untuk komunikasi dengan MySQL |
| `mysql2` | Driver koneksi MySQL |
| `jsonwebtoken` | Pembuatan dan verifikasi JWT token |
| `bcryptjs` | Hashing password |
| `multer` | Handling upload file (poster acara) |
| `cors` | Mengizinkan cross-origin requests |
| `dotenv` | Membaca variabel environment dari file `.env` |
