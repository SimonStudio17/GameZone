const searchInput = document.getElementById("game-search");
const cards = [...document.querySelectorAll(".game-card")];
const emptyState = document.getElementById("empty-state");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase("pl");
  let visible = 0;
  cards.forEach(card => {
    const matches = card.dataset.name.toLocaleLowerCase("pl").includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  emptyState.hidden = visible !== 0;
});
document.getElementById("year").textContent = new Date().getFullYear();
