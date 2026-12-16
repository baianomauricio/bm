(() => {
  const controls = document.querySelector(".filters");
  if (!controls) return;
  const buttons = [...controls.querySelectorAll("button")];
  const cards = [...document.querySelectorAll(".model")];
  const count = document.querySelector(".count");
  function setVendor(selected) {
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button === selected));
    for (const card of cards)
      card.hidden =
        selected.dataset.vendor !== "all" &&
        card.dataset.vendor !== selected.dataset.vendor;
    const shown = cards.filter((card) => !card.hidden).length;
    count.textContent = `${shown} of ${cards.length} models shown`;
  }
  for (const button of buttons)
    button.addEventListener("click", () => setVendor(button));
  setVendor(buttons[0]);
  controls.hidden = false;
})();
