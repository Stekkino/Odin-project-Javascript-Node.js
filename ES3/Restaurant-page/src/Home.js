export function loadHome() {
  const content = document.getElementById("content");

  const title = document.createElement("h1");
  title.textContent = "La Trattoria di Mario";

  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80";
  image.alt = "Interno accogliente de La Trattoria di Mario";
  image.width = 600;

  const description = document.createElement("p");
  description.textContent =
    "Benvenuti alla Trattoria di Mario, dove la tradizione incontra ingredienti freschissimi scelti ogni mattina.";

  const hours = document.createElement("p");
  hours.textContent = "Aperti tutti i giorni dal martedì alla domenica, a pranzo e a cena.";

  content.append(title, image, description, hours);
}