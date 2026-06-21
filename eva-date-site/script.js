const openBtn = document.getElementById("openBtn");
const invite = document.getElementById("invite");

openBtn.addEventListener("click", () => {

    invite.scrollIntoView({
        behavior: "smooth"
    });

});
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalSection = document.getElementById("final");
yesBtn.addEventListener("click", () => {

    finalSection.style.display = "flex";

    finalSection.scrollIntoView({
        behavior: "smooth"
    });

});
noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;

});