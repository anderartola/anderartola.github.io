(() => {
  const shelf = document.querySelector("[data-bookshelf]");
  if (!shelf) return;

  const spines = Array.from(shelf.querySelectorAll(".book-spine"));
  const cards = Array.from(shelf.querySelectorAll(".book-card"));
  if (!spines.length || !cards.length) return;

  function selectBook(spine) {
    const selectedId = spine.getAttribute("aria-controls");
    cards.forEach((card) => {
      card.hidden = card.id !== selectedId;
    });
    spines.forEach((book) => {
      book.setAttribute("aria-expanded", String(book === spine));
    });
  }

  function selectLinkedBook() {
    selectBook(spines.find((spine) => spine.hash === window.location.hash) || spines[0]);
  }

  shelf.classList.add("is-interactive");
  selectLinkedBook();
  window.addEventListener("hashchange", selectLinkedBook);

  spines.forEach((spine) => {
    spine.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") selectBook(spine);
    });
    spine.addEventListener("focus", () => selectBook(spine));
    spine.addEventListener("click", (event) => {
      event.preventDefault();
      selectBook(spine);
    });
  });
})();
