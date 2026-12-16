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

// Long lists use a native modal where available. The details disclosure
// is still usable with JavaScript off or in a browser without showModal.
(() => {
  const modal = document.createElement("dialog");
  if (!modal.showModal || !document.querySelector(".model .uc")) return;
  modal.className = "uc-card";
  modal.setAttribute("aria-labelledby", "model-use-cases-heading");
  const header = document.createElement("header");
  header.className = "uc-head";
  const title = document.createElement("h2");
  title.id = "model-use-cases-heading";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "uc-close";
  close.autofocus = true;
  close.textContent = "Close";
  close.addEventListener("click", () => modal.close());
  header.append(title, close);
  modal.append(header);
  document.body.append(modal);

  for (const disclosure of document.querySelectorAll(".model .uc")) {
    const summary = disclosure.querySelector("summary");
    const card = disclosure.closest(".model");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "uc-trigger";
    button.textContent = summary.textContent;
    button.setAttribute("aria-label", summary.getAttribute("aria-label"));
    button.setAttribute("aria-haspopup", "dialog");
    disclosure.before(button);
    disclosure.hidden = true;
    button.addEventListener("click", () => {
      title.textContent = card.querySelector("h3").textContent;
      const list = disclosure.querySelector(".bestfor").cloneNode(true);
      modal.replaceChildren(header, list);
      modal.scrollTop = 0;
      modal.showModal();
    });
  }
  modal.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    modal.close();
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  });
})();
