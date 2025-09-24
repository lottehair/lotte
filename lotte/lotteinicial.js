// Script do menu mobile
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector("nav ul");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
//<img class="favoritos" src="favoritos.png" alt="Favoritos">