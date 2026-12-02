const myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
  this.info = function () {
    const readStatus = this.read ? "già letto" : "non ancora letto";
    return `${this.title} di ${this.author}, ${this.pages} pagine, ${readStatus}`;
  };
}

function addBookToLibrary(title, author, pages, read) {   //semplice funzione per aggiungere un libro alla libreria
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

// 1. Disegna le card nella pagina principale
function displayBooks() {
  const library = document.getElementById("library");
  library.textContent = "";
  myLibrary
  myLibrary.forEach((book) => {
    const card = document.createElement("article");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    const img = document.createElement("img");
    img.src = "2.jpg";
    img.alt = book.title;

    const infoBox = document.createElement("div");
    infoBox.classList.add("card-info");

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Autore: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `${book.pages} pagine`;

    const status = document.createElement("p");
    status.textContent = book.read ? "Stato: Letto" : "Stato: Da leggere";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Rimuovi libro";
    removeButton.addEventListener("click", () => {
      const bookIndex = myLibrary.findIndex(
        (libraryBook) => libraryBook.id === card.dataset.id
      );

      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBooks();
        displayDropdown();
      }
    });

    infoBox.append(title, author, pages, status);
    card.append(img, infoBox, removeButton);
    library.appendChild(card);
  });
}

// 2. Disegna la lista dentro il menu "Seleziona Libro"
function displayDropdown() {
  const dropdownList = document.getElementById("dropdown-list");
  dropdownList.textContent = "";

  myLibrary.forEach((book) => {
    const row = document.createElement("div");
    row.classList.add("dropdown-row");

    const title = document.createElement("span");
    title.textContent = book.title;

    const author = document.createElement("span");
    author.textContent = book.author;

    const pages = document.createElement("span");
    pages.textContent = book.pages;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = book.read;

    // Quando spunti la casella, aggiorna il libro e anche le card sotto
    checkbox.addEventListener("change", () => {
      book.read = checkbox.checked;
      displayBooks();
    });

    row.append(title, author, pages, checkbox);
    dropdownList.appendChild(row);
  });
}

// 3. Apertura/chiusura del menu "Seleziona Libro"
const selectBookBtn = document.getElementById("select-book-btn");
const bookDropdown = document.getElementById("book-dropdown");

selectBookBtn.addEventListener("click", () => {
  displayDropdown();
  bookDropdown.classList.toggle("hidden");
});

// 4. Gestione modale "+ Nuovo Libro"
const dialog = document.getElementById("book-dialog"); 
//dialog è il nome della var che usiamo, document.getElementById("book-dialog") è il metodo che ci permette di 
// selezionare l'elemento con id "book-dialog" nel nostro HTML. In questo caso, dialog rappresenta la 
// finestra che appare quando l'utente clicca sul pulsante "+ Nuovo Libro".
const newBookBtn = document.getElementById("new-book-btn");
const cancelBtn = document.getElementById("cancel-btn");
const form = document.getElementById("book-form");
const writerStatusInput = document.getElementById("writer-status");
const writerError = document.getElementById("writer-error");

writerStatusInput.addEventListener("input", () => {
  writerError.hidden = true;
  writerStatusInput.removeAttribute("aria-invalid");
});

newBookBtn.addEventListener("click", () => dialog.showModal());
cancelBtn.addEventListener("click", () => dialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;
  const writerStatus = writerStatusInput.value.trim().toLowerCase();

  if (writerStatus !== "scrittore") {
    writerError.hidden = false;
    writerStatusInput.setAttribute("aria-invalid", "true");
    return;
  }

  addBookToLibrary(title, author, pages, read);
  displayBooks();
  displayDropdown();

  form.reset();
  dialog.close();
});

// Libri iniziali
addBookToLibrary("Libro di Ciccio", "CiccioGamer89", 295, true);
addBookToLibrary("The Lord of the Rings", "J.R.R. Tolkien", 1178, false);

displayBooks();