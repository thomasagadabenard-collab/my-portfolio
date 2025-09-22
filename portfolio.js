const hamburger = document.querySelector(".hamburger")
const navBarMenu = document.querySelector(".nav-bar-menu")


hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navBarMenu.classList.toggle("active");
});

/*Animate about section*/
const aboutSection = document.querySelector(".about-section")

aboutSection.addEventListener("mouseenter", () => {
    aboutSection.classList.add("active");
});

aboutSection.addEventListener("mouseleave", () => {
    aboutSection.classList.remove("active");
});