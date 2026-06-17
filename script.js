// =================================================
// Change nav style when the page is scrolled
// =================================================
const navbar = document.getElementById("navbar");
const SCROLL_THRESHOLD = 50; // pixels scrolled before style changes

function handleScroll() {
  if (window.scrollY > SCROLL_THRESHOLD) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleScroll);
handleScroll(); // run once on load in case page is refreshed mid-scroll
