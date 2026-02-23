const  text = ["Gradis-Banza", "Developpeur-Web", "Innovateur", "Leader", "Etudiant"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
(function type() {
    if(count === text.length ) {count = 0;
}
currentText = text[count];
letter = currentText.slice(0, ++index);
document.querySelector(".typing").textContent = letter;
if (letter.length === currentText.length) {
    count++;
    index = 0;
}
setTimeout(type, 150);
})();
const sections =
document.querySelectorAll(".section");
function revealUnderline() {
    sections.forEach(section => {
        const sectionTop =
        section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(sectionTop  < windowHeight - 100) {
            section.classList.add(visible);
            }
    });
}