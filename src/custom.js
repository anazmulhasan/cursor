// Custom cursor logic
const cursor = document.getElementById("custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
});

// Optional: cursor grows when hovering interactive elements
const interactiveElements = document.querySelectorAll("a, button, li, .hover\\:bg-gradient-to-r");
interactiveElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.classList.add("scale-150", "bg-pink-500");
  });
  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("scale-150", "bg-pink-500");
  });
});
