const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}
