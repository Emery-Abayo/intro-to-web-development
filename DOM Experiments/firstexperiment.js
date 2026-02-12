
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    alert(`Opening ${button.textContent} link...`);
  });
});
