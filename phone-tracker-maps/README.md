# 📍 Phone Tracker Maps - Prototype

Website prototype untuk melacak lokasi nomor telepon yang tersimpan menggunakan Google Maps.

## 🚀 Fitur

- **Peta Interaktif**: Tampilan Google Maps dengan marker untuk setiap kontak
- **Manajemen Kontak**: Tambah, lihat, dan hapus kontak dengan nomor telepon
- **Pencarian**: Cari kontak berdasarkan nama atau nomor telepon
- **Lokasi Real-time**: Klik pada peta untuk mengisi koordinat otomatis
- **Data Persistence**: Data kontak tersimpan di localStorage browser
- **Responsive Design**: UI modern dengan Tailwind CSS

## 📋 Cara Setup

### 1. Install Dependencies
```bash
cd phone-tracker-maps
npm install
```

### 2. Setup Google Maps API Key

Untuk menggunakan Google Maps, Anda perlu API key dari Google Cloud Console:

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang ada
3. Enable **Maps JavaScript API**
4. Buat credentials (API Key)
5. Ganti `YOUR_GOOGLE_MAPS_API_KEY` di file `src/App.js` dengan API key Anda:

```javascript
<LoadScript googleMapsApiKey="YOUR_ACTUAL_API_KEY_HERE">
```

### 3. Jalankan Aplikasi

```bash
npm start
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🎯 Cara Penggunaan

1. **Tambah Kontak Baru**:
   - Klik tombol "Tambah Kontak"
   - Isi nama dan nomor telepon
   - Klik pada peta untuk mengisi koordinat otomatis, atau isi manual
   - Isi alamat (opsional)
   - Klik "Simpan Kontak"

2. **Lihat Lokasi Kontak**:
   - Klik kontak di sidebar untuk fokus ke lokasi di peta
   - Klik marker di peta untuk melihat detail kontak

3. **Cari Kontak**:
   - Gunakan search bar untuk mencari berdasarkan nama atau nomor

4. **Hapus Kontak**:
   - Klik tombol × pada card kontak untuk menghapus

## 🛠️ Teknologi

- **React** - Frontend framework
- **Tailwind CSS** - Styling
- **@react-google-maps/api** - Google Maps integration
- **LocalStorage** - Data persistence

## 📝 Catatan

- Data kontak disimpan di localStorage browser (tidak ada backend)
- Untuk production, disarankan menggunakan database dan backend API
- API key Google Maps harus di-restrict untuk keamanan
- Koordinat default: Jakarta, Indonesia (-6.2088, 106.8456)

## 🔧 Build untuk Production

```bash
npm run build
```

File production akan tersimpan di folder `build/`

## 📄 License

MIT License - Free to use for personal and commercial projects
