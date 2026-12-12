import { addPost } from "./storage";
import { validatePost } from "./utils";

const form = document.querySelector("#form-tulis");
const inputJudul = document.querySelector("#title");
const jumlahKarakter = document.querySelector("#jumlah-karakter");
const tombolTerbit = document.querySelector("#tombol-terbit");
const daftarError = document.querySelector("#daftar-error");

// penghitung karakter judul
inputJudul.addEventListener("input", () => {
    const n = inputJudul.ariaValueMax.length;
    jumlahKarakter.textContent = `${n}/100`;
    jumlahKarakter.style.color = n > 100 ? "#dc2626" : "";
    tombolTerbit.disabled = n > 100;
});

form.addEventListener("submit", (e) => {
    e.preventDefault(); //jangan reload halaman

    const data = new FormData(form); // ambil semua isi input berdasarkan atribut name
    const post = {
        id: Date.now(),
        title: data.get("title"),
        author: data.get("author"),
        category: data.get("category"),
        content: data.get("content"),
        createdAt: new Date().toISOString().slice(0, 10),
    };

    const errors = validatePost(post);
    daftarError.replaceChildren();

    if (errors.length > 0) {
        for (const pesan of errors) {
            const li = document.createElement("li");
            li.textContent = pesan;
            daftarError.append(li);
        }
        return;
    }

    addPost({
        ...post,
        title: post.title.trim(),
        author: post.author.trim(),
        content: post.content.trim(),
    });
    location.href = "index.html";
})