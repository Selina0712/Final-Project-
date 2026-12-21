const modeButton = document.querySelector("#modeButton");
const modeIcon = document.querySelector("#modeIcon");
const body = document.querySelector("body");

let darkMode = false;

modeButton.addEventListener("click", changeMode);

function changeMode() {
    if (darkMode === false) {
        body.style.backgroundColor = "#A8BDBB";
        body.style.color = "#203638";
        modeIcon.src = "image/sun.svg";
        darkMode = true;
    } else {
        body.style.backgroundColor = "";
        body.style.color = "";
        modeIcon.src = "image/moon.svg";
        darkMode = false;
    }
}