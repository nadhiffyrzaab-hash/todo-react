Jurnal Vibecoding & Rekayasa Perangkat Lunak
Nama: Nadhif Fayruz Ramadhan
Kelas: 11B
Nama Proyek: Todo List React
Link Vercel: https://todo-react-jet-delta.vercel.app/

1. Definisi Stack & Arsitektur
Lingkungan Pengembangan: ReactJS dengan Vite
Routing: react-router-dom
Styling: CSS Murni
aManajemen State: useState
AI Assistant: ChatGPT
Alasan Pemisahan Komponen
Saya memisahkan komponen TodoItem agar kode lebih rapi dan mudah digunakan kembali. Dengan pemisahan komponen, file App.jsx tidak terlalu penuh dan setiap bagian memiliki tugas masing-masing.

2. Strategi Prompting
Prompt 1
"Bantu buatkan fitur tambah dan hapus todo menggunakan React useState."
Prompt 2
"Buatkan tampilan Todo List sederhana dengan CSS agar terlihat lebih rapi."
Hasil Evaluasi Prompt
AI membantu mempercepat pembuatan kode, tetapi beberapa bagian masih perlu diperbaiki dan disesuaikan kembali agar sesuai dengan kebutuhan proyek.

3. Log Problem Solving
Deskripsi Error / Bug
Fitur hapus todo awalnya tidak bekerja saat tombol ditekan.
Langkah Investigasi
Saya mengecek parameter id dan mencoba melihat struktur fungsi deleteTodo.
Kolaborasi dengan AI
"Saya meminta AI membantu mencari penyebab tombol hapus tidak bekerja pada React."
Solusi Akhir
Ternyata parameter id belum dikirim dengan benar ke fungsi deleteTodo sehingga data tidak terhapus.

4. Refleksi Pribadi
Saya belajar bahwa AI dapat membantu mempercepat proses coding, tetapi saya tetap harus memahami logika dasar program agar bisa memperbaiki error dan memahami struktur aplikasi.