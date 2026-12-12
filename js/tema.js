// js/tema.js
// mode gelap: tombol #toggle-tema ada di navbar setiap halaman.

const tombolTema = document.querySelector("#toggle-tema");

if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
}

tombolTema.addEventListener("click", () => {
    const gelap = document.body.classList.toggle("dark"); // true kalau class baru ditambahkan
    localStorage.setItem("tema", gelap ? "dark" : "light");
});