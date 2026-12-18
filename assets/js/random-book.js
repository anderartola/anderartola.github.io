(() => {
  const picker = document.querySelector(".book-picker");
  const books = Array.from(picker.querySelectorAll(".book-pick"));
  let current;

  picker.querySelector("button").addEventListener("click", () => {
    const choices = books.length > 1 ? books.filter((book) => book !== current) : books;
    if (current) current.hidden = true;
    current = choices[Math.floor(Math.random() * choices.length)];
    current.hidden = false;
    current.scrollIntoView({ block: "nearest" });
  });

  picker.hidden = false;
})();
