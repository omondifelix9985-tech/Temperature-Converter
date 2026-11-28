const tempInput = document.querySelector(".temp-input");
const celcious = document.querySelector(".celcious");
const kelvin = document.querySelector(".kelvin");
const actionButton = document.querySelector(".action-button");
const tempResult = document.querySelector(".temp-result");
const clipCard = document.querySelector(".clip-card");
let temp;

// Default Degrees
actionButton.addEventListener("click", () => {
  if (celcious.checked) {
    temp = Number(tempInput.value);
    temp = temp + 273;
    clipCard.classList.add("expand");
    tempResult.textContent = `${temp} K`;
  } else if (kelvin.checked) {
    temp = Number(tempInput.value);
    temp = temp - 273;
    clipCard.classList.add("expand");
    tempResult.textContent = `${temp}\u00B0`;
  } else {
    clipCard.classList.add("expand")
    tempResult.textContent = "Please Enter Temperature";
    tempResult.style.fontSize = "1rem"
  }
});
// \u00B0
