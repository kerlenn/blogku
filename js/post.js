import { getPostById, deletePost } from "./storage";
import { formatDate, getReadingTime, getCategoryColor } from "./utils";

const wadah = document.querySelector("#detail-post");

// ambil id dari URL, contoh post.html?id=3 -> 3
const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));
const post = getPostById(id);

function tampilkanTidakDitemukan() {
    const judul = document.createElement("h1");
    judul.textContent = "Tulisan tidak ditemukan";
    const link = document.createElement("a");
    link.href = "index.html";
    link.textContent = "← Kembali ke beranda";
    wadah.append(judul, link);
}

function tampilkanPost() {
    const { title, author, category, content, createdAt } = post;
    document.title = `${title} | BlogKu`;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = category;
    badge.style.backgroundColor = getCategoryColor(category);

    const judul = document.createElement("h1");
    judul.textContent = title;

    const info = document.createElement("p");
    info.className = "info";
    info.textContent = `Oleh ${author} · ${formatDate(createdAt)} · ${getReadingTime(content)}`;

    wadah.append(badge, judul, info);

    // pisahkan isi per baris menjadi paragraf
    for (const teks of content.split("\n")) {
        if (teks.trim() === "") continue;
        const p = document.createElement("p");
        p.textContent = teks;
        wadah.append(p);
    }

    const tombolHapus = document.createElement("button");
    tombolHapus.className = "tombol tombol-hapus";
    tombolHapus.textContent = "Hapus tulisan";
    tombolHapus.addEventListener("click", () => {
        const yakin = confirm(`Hapus "${title}"?`);
        if (!yakin) return;
        deletePost(id);
        location.href = "index.html";
    });

    const kembali = document.createElement("p");
    const link = document.createElement("a");
    link.href = "index.html";
    link.textContent = "← Kembali ke beranda";
    kembali.append(link);

    wadah.append(tombolHapus, kembali);
}

if (post) {
    tampilkanPost();
} else {
    tampilkanTidakDitemukan();
}

