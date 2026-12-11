// js/data.js
// Data awal BlogKu. Dipakai saat localStorage masih kosong.

export const contohPosts = [
    {
        id: 1,
        title: "Belajar Flexbox dari Nol",
        author: "Kerlen",
        category: "CSS",
        content:
            "Flexbox membantu kita menyusun elemen dalam satu baris atau satu kolom tanpa ribet. Cukup tulis display flex di elemen induk, dan semua anaknya langsung berjejer. Properti yang paling sering dipakai adalah justify-content untuk sumbu utama, align-items untuk sumbu silang, dan gap untuk memberi jarak antar item.",
        createdAt: "2026-11-01"
    },
    {
        id: 2,
        title: "Apa itu DOM?",
        author: "Kerlen",
        category: "Javascript",
        content: "DOM adalah cara browser melihat halamn HTML sebagai pohon objek. Dengan Javascript kita bisa memilih elemen memakai querySelector, mengubah teksnya dengan textContent, menambah class dengan classList, dan membuat elemen baru dengan createElement.",
        createdAt: "2026-11-28",
    },
    {
        id: 3,
        title: "Persiapan Magang Front End",
        author: "Kerlen",
        category: "Karier",
        content: "Lima hal yang aku siapkan sebelum magang: paham alur Git dan Pull Request, punya portofolio di GitHub, bisa membaca dokumentasi, terbiasa menulis pesan commit yang jelas, dan berani bertanya setelah mencoba sendiri selama tiga puluh menit.",
        createdAt: "2026-11-25",
    },
    {
        id: 4,
        title: "Struktur Dasar Halaman HTML",
        author: "Kerlen",
        category: "HTML",
        content: "Setiap halaman HTML punya doctype, tag html, head, dan body. Bagian head berisi informasi tentang halaman seperti title dan meta viewport, sedangkan body berisi semua yang tampil di layar. Pakai tag semantik seperti header, main, dan footer supaya struktur halaman jelas.",
        createdAt: "2026-11-20",
    },
    {
        id: 5,
        title: "Kenapa Belajar React?",
        author: "Andi",
        category: "React",
        content: "React membuat kita menyusun tampilan dari komponen kecil yang bisa dipakai ulang. Kita cukup menjelaskan tampilan berdasarkan data, lalu React yang mengurus perubahan DOM saat data berubah. KOnsep utamanya adalah component, props, dan state.",
        createdAt: "2026-11-15",
    },
    {
        id: 6,
        title: "Grid untuk Galeri Kartu",
        author: "Kerlen",
        category: "CSS",
        content: "CSS Grid cocok untuk susunan dua dimensi seperti galeri. Dengan grid-template-columns kita menentukan jumlah kolom, lalu media query mengubah jumlah kolom sesuai lebar layar: satu kolom di HP, dua di tablet, tiga di laptop.",
        createdAt: "2026-11-10",
    },
];