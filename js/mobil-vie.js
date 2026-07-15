const menuButton = document.getElementById("menu-btn");
const mobileViewSideBar = document.querySelector(".mobile-view-side-bar");

menuButton.addEventListener("click", function() {
  mobileViewSideBar.classList.toggle("open");
})