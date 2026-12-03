/* Subtle interaction feedback; page navigation remains immediate. */
document.addEventListener("click", (event) => {
  const target = event.target.closest(
    "a, button, summary, input[type='checkbox'], input[type='radio'], select",
  );

  if (!target) return;

  target.classList.remove("asm-click-feedback");
  void target.offsetWidth;
  target.classList.add("asm-click-feedback");

  window.setTimeout(() => {
    target.classList.remove("asm-click-feedback");
  }, 180);
});
