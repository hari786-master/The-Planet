document.documentElement.style.setProperty(
    "--btn-bg",
    planetData.colors.background
);
document.documentElement.style.setProperty(
    "--btn-border",
    planetData.colors.border
);

const currentPath = window.location.pathname;
const menuItems = document.querySelectorAll(".head ul a");
menuItems.forEach(a => {
    if (a.getAttribute("href") === currentPath) {
        a.classList.add("active");
        const activeBtn = document.querySelector(".active");
        activeBtn.style.backgroundColor = planetData.colors.background;
        activeBtn.style.borderColor = planetData.colors.border;
    }
});

let buttons = document.querySelectorAll(".planetContent button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const tab = button.getAttribute("id");
        buttons.forEach(btn => { btn.classList.remove("color") });
        button.classList.add("color");
        document.documentElement.style.setProperty(
            "--btn-bg",
            planetData.colors.background
        );
        document.documentElement.style.setProperty(
            "--btn-border",
            planetData.colors.border
        );
        if (tab == "overview") {
            textContent.innerText = planetData.overview.content;
            planetImg.src = "/views" + planetData.images.planet;
        } else if (tab == "structure") {
            textContent.innerText = planetData.structure.content;
            planetImg.src = "/views" + planetData.images.internal;
        } else if (tab == "geology") {
            textContent.innerText = planetData.geology.content;
            planetImg.src = "/views" + planetData.images.geology;
        }
    })
})