const tombolHamburger = document.querySelector(".tombol-hamburger");
const menu = document.querySelector(".menu");

tombolHamburger.addEventListener("click", () => {
    menu.classList.toggle("aktif")
})