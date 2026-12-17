const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = function () {
  navLinks.style.display = navLinks.style.display === "block" ? "none" : "block";
};

navLinks.querySelectorAll("a").forEach(function (link) {
  link.onclick = function () {
    navLinks.style.display = "none";
  };
});

document.getElementById("year").textContent = new Date().getFullYear();
