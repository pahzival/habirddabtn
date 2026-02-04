const btn = document.getElementById("btn");
const mouseBox = document.getElementById("mouseBox");
const keyBox = document.getElementById("keyBox");

// Mouse move event
document.addEventListener("mousemove", (e) => {
  mouseBox.textContent = `x: ${e.clientX}, y: ${e.clientY}`;
});

// Key press event
document.addEventListener("keydown", (e) => {
  keyBox.textContent = `Pressed: ${e.key.toUpperCase()}`;
});

// Button events
btn.addEventListener("click", () => {
  btn.textContent = "you clik da boton haha";
});

btn.addEventListener("mouseenter", () => {
  btn.textContent = "you habird za buton";
});

btn.addEventListener("mouseleave", () => {
  btn.textContent = "Hover or Click me";
});
