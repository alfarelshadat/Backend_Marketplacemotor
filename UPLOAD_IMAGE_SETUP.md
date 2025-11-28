# Setup Supabase Storage untuk Upload Image

## Langkah-langkah Setup di Supabase

### 1. Buat Bucket untuk Brands
- Buka Supabase Dashboard
- Pergi ke **Storage** menu
- Klik **+ Create a new bucket**
- Nama bucket: `brands`
- Pilih **Public** agar file bisa diakses langsung
- Klik **Create bucket**

### 2. Buat Bucket untuk Motorcycles
- Klik **+ Create a new bucket** lagi
- Nama bucket: `motorcycles`
- Pilih **Public**
- Klik **Create bucket**

### 3. Verifikasi CORS di Supabase
- Pergi ke **Settings** → **API**
- Pastikan URL Anda sudah terdaftar di CORS allowed origins
- Untuk development: `http://localhost:3000`

## Fitur Upload Image

### Brand dengan Image
**POST** `/api/brands/upload`
- Form Data:
  - `name` (string) - Nama brand
  - `image` (file) - File gambar (max 5MB)

**PUT** `/api/brands/{id}/upload`
- Form Data:
  - `name` (string) - Nama brand (baru)
  - `image` (file) - File gambar baru (max 5MB)
- Gambar lama akan otomatis dihapus

### Motorcycle dengan Image
**POST** `/api/motorcycles/upload`
- Form Data:
  - `name` (string) - Nama motorcycle
  - `brand_id` (number) - ID brand
  - `year` (number) - Tahun
  - `image` (file) - File gambar (max 5MB)

**PUT** `/api/motorcycles/{id}/upload`
- Form Data:
  - `name` (string) - Nama motorcycle (baru)
  - `image` (file) - File gambar baru (max 5MB)
- Gambar lama akan otomatis dihapus

## Validasi File
- Tipe file yang diizinkan: JPEG, PNG, WebP, GIF
- Ukuran maksimal: 5MB
- Nama file otomatis di-generate dengan timestamp

## Testing
- Buka `http://localhost:3000` di browser
- Gunakan tab "With Image" untuk upload image
- Response akan menampilkan URL public dari gambar

## Troubleshooting

### Error: "File harus berupa gambar"
- Pastikan format file adalah JPEG, PNG, WebP, atau GIF
- Cek ukuran file (max 5MB)

### Error: "Upload gagal"
- Pastikan bucket sudah dibuat di Supabase
- Pastikan bucket bersifat Public
- Cek kembali CORS settings di Supabase

### Gambar tidak bisa diakses
- Pastikan bucket setting sudah Public
- Cek URL yang dikembalikan dari API
