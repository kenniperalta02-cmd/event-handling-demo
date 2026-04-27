const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const form = document.getElementById("myForm");
const keyOutput = document.getElementById("keyOutput");
const box = document.getElementById("box");

clickBtn.addEventListener("click", () => {
  output.textContent = "Button clicked!";
});

textInput.addEventListener("input", (e) => {
  output.textContent = "Typing: " + e.target.value;
});

textInput.addEventListener("change", (e) => {
  console.log("Changed to:", e.target.value);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  output.textContent = "Form submitted!";
});

document.addEventListener("keyup", (e) => {
  keyOutput.textContent = e.key;
});

box.addEventListener("mouseover", () => {
  box.style.background = "yellow";
});

box.addEventListener("mouseout", () => {
  box.style.background = "lightgray";
});

textInput.addEventListener("focus", () => {
  console.log("Input focused");
});

textInput.addEventListener("blur", () => {
  console.log("Input lost focus");
});
