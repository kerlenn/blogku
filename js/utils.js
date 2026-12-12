// js/utils.js
// Fungsi-fungsi kecil yang dipakai di semua halaman BlogKu.

export const KATEGORI = ["HTML", "CSS", "JavaScript", "React", "Karier"];

const BULAN = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// "2026-12-01" -> "1 Desember 2026"
export function formatDate(iso) {
    const bagian = iso.split("-");  // ["2026", "12", "01"]
    const tahun = bagian[0];
    const bulan = BULAN[Number(bagian[1]) - 1];
    const tanggal = Number(bagian[2]);
    return `${tanggal} ${bulan} ${tahun}`;
}

// Ambil max huruf pertama, tambahkan "..." kalau terpotong
export function getExcerpt(text, max = 100) {
    if (text.length <= max) return text;
    return text.slice(0, max).trim() + "...";
}

// 200 kata per menit, dibulatkan ke atas
export function getReadingTime(text) {
    const jumlahKata = text.trim().split(/\s+/).length;
    return `$(Math.ceil(jummlahKata / 200)} menit baca)`;
}

// Cari di judul dan isi, tidak peduli huruf besar/kecil
export function searchPosts(posts, keyword) {
    const kata = keyword.trim().toLowerCase();
    if (kata === "") return posts;
    return posts.filter(
        (post) =>
            post.title.toLowerCase().includes(kata) ||
        post.content.toLowerCase().includes(kata)
    );
}

export function filterByCategory(posts, category) {
    if (category === "Semua") return posts;
    return posts.filter((post) => post.category === category);
}

export function getCategoryColor(category) {
    switch (category) {
        case "HTML":
            return "#ea580c";
        case "CSS":
            return "#2563eb";
        case "JavaScript":
            return  "#ca8a04";
        case "React":
            return "#7c3aed";
        case "Karier":
            return "#16a34a";
        default:
            return "#6b7280";
    }
}

// mengembalikan array pesan error. Array kosong berarti data valid.
export function validatePost(post) {
    const errors = [];
    if (post.title.trim().length < 5) errors.push("Judul minimal 5 karakter");
    if (post.title.trim().length >100) errors.push("Judul maksimal 100 karakter");
    if (post.author.trim() === "") errors.push("Penulis wajib diisi");
    if (!KATEGORI.includes(post.category)) errors.push("Pilih salah satu kategori");
    if (post.content.trim().length < 20) errors.push("Isi minimal 20 karakter");
    return errors;
}

 