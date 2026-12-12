// js/beranda.js
import { getPosts, savePosts } from "./storage";
import {
    KATEGORI,
    formatDate,
    getExcerpt,
    getReadingTime,
    searchPosts,
    filterByCategory,
    getCategoryColor,
} from "./utils";

const daftar = document.querySelector("#daftar-post");
const inputCari = document.querySelector("#cari")
const wadahFilter = document.querySelector("#filter");
const tombolImpor = document.querySelector("#tombol-impor");
const statusImpor = document.querySelector("#status-impor");

let keyword = "";
let kategoriAktif = "Semua";

// Membuat satu kartu post
function buatKartu(post) {
    const { id, title, category, content, createdAt } = post;

    const kartu = document.createElement("article");
    kartu.className = "kartu";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = category;
    badge.style.backgroundColor = getCategoryColor(category);

    const judul = document.createElement("h2");
    const linkJudul = document.createElement("a");
    linkJudul.href = `post.html?id=${id}`;
    linkJudul.textContent = title;
    judul.append(linkJudul);

    const info = document.createElement("p");
    info.className = "info";
    info.textContent = `${formatDate(createdAt)} · ${getReadingTime(content)}`;

    const ringkasan = document.createElement("p");
    ringkasan.textContent = getExcerpt(content);

    const linkBaca = document.createElement("a");
    linkBaca.href = `post.html?id=${id}`;
    linkBaca.className = "baca";
    linkBaca.textContent = "baca selengkapnya";

    kartu.append(badge, judul, info, ringkasan, linkBaca);
    return kartu;
}

// menggambar ulang daftar post
function render(posts) {
    daftar.replaceChildren(); //kosongkan isi lama

    if (posts.length === 0) {
        kosong.textContent = "Tidak ada tulisan yang cocok.";
        daftar.append(kosong);
        return;
    }

    for (const post of posts) {
        daftar.append(buatKartu(post));
    }
}

//ambil data, saring, lalu gambar
function tampilkan() {
    const hasilCari = searchPosts(getPosts(), keyword);
    const hasil = filterByCategory(hasilCari, kategoriAktif);
    render(hasil);
}

// tombol filter kategori dibuat dari array
function buatTombolFilter() {
    for (const kategori of ["Semua", ...KATEGORI]) {
        const tombol = document.createElement("button");
        tombol.type = "button";
        tombol.textContent = kategori;
        if (kategori === kategoriAktif) tombol.classList.add("aktif");
        tombol.addEventListener("click", () => {
            kategoriAktif = kategori;
            document
                .querySelectorAll("#filter button")
                forEach((b) => b.classList.remove("aktif"));
            tombol.classList.add("aktif");
            tampilkan();
        });

        wadahFilter.append(tombol);
    } 
}

inputCari.addEventListener("input", (e) => {
    keyword = e.target.value;
    tampilkan();
});

// impor 3 tulisan contoh dari API
tombolImpor.addEventListener("click", async () => {
    tombolImpor.disabled = true;
    statusImpor.textContent = "Mengimpor...";
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
        if (res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const hariIni = new Date().toISOString().slice(0, 10);
        const postBaru = data.map((p) => ({
            id: Date.now() + p.id,
            title: p.title,
            author: "Tamu",
            category: "Karier",
            content: p.body,
            createdAt: hariIni,
        }));

        savePosts([...postBaru, ...getPosts()]);
        statusImpor.textContent = `${postBaru.length} tulisan berhasil diimpor.`;
        tampilkan();
    }   catch (err) {
        statusImpor.textContent = `Gagal mengimpor: ${err.message}`;
    }   finally {
        tombolImpor.disabled = false;
    }
});

buatTombolFilter();
tampilkan();