const pages = ["home", "closet", "today", "result"];
const navLinks = document.querySelectorAll("nav a");


function showPage() {
  let name = location.hash.slice(1);

  if (!pages.includes(name)) {
    name = "home";
  }
pages.forEach((page) => {
    document.querySelector("#v-" + page).classList.toggle("on", page === name);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + name);
  });
}

window.addEventListener("hashchange", showPage);
showPage();