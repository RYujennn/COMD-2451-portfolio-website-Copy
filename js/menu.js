// Mobile navigation based on the Week 12 hamburger menu example.
var menuButton = document.getElementById("menu-button");
var menu = document.getElementById("menu");
document.querySelector("header").classList.add("ready");

menuButton.onclick = function () {
  var isOpen = menu.classList.toggle("active");
  menuButton.setAttribute("aria-expanded", isOpen);
};

function closeMenu() {
  menu.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
}

menu.onclick = closeMenu;

document.querySelector("header").onkeydown = function (event) {
  if (event.key === "Escape" && menu.classList.contains("active")) {
    closeMenu();
    menuButton.focus();
  }
};
