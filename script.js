const booksList = document.querySelector("#books-list");
const submitBtn = document.querySelector("#submit-btn");
const titleInput = document.querySelector("#title-input");
const authorInput = document.querySelector("#author-input");
const pagesInput = document.querySelector("#pages-input");
const isReadCheckbox = document.querySelector("#read-checkbox");
const dialog = document.querySelector("dialog");

class Book {
  id = crypto.randomUUID();

  constructor(title, author, pages, isRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
  }

  static set isRead(book) {
    book.isRead = !book.isRead;
  }

  static addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
  }

  static deleteBook(id) {
    const deleted = myLibrary.filter((book) => book.id !== id);
    myLibrary = deleted;
    renderBooks();
  }
}

let myLibrary = [
  new Book("Where the Crawdads Sing", "Delia Owens", 384, true),
  new Book("The Midnight Library", "Matt Haig", 304, false),
  new Book("The Vanishing Half", "Brit Bennett", 352, true),
  new Book("Project Hail Mary", "Andy Weir", 496, true),
  new Book("Lessons in Chemistry", "Bonnie Garmus", 400, false),
];

function renderBooks() {
  booksList.innerHTML = "";

  for (let i = 0; i < myLibrary.length; i++) {
    const book = myLibrary[i];
    const bookId = book.id;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const div = document.createElement("div");
    const deleteBtn = document.createElement("button");
    const changeIsRead = document.createElement("button");

    deleteBtn.innerText = "Delete";
    changeIsRead.innerText = "Read Status";

    deleteBtn.addEventListener("click", () => {
      Book.deleteBook(bookId);
    });

    changeIsRead.addEventListener("click", () => {
      Book.isRead = book;
      renderBooks();
      console.log(book);
    });

    span.innerHTML = `<h2>${book.title}</h2>
      <h3>${book.author}</h3>
      <p>${book.pages} pages</p>
      <p>Read: ${book.isRead ? "Yes" : "No"}</p>`;

    div.classList.add("book-buttons");
    li.classList.add("book-card");
    div.append(deleteBtn, changeIsRead);
    li.append(span, div);
    booksList.append(li);
  }
}

function resetFields() {
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  isReadCheckbox.checked = false;
}

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  Book.addBookToLibrary(
    titleInput.value,
    authorInput.value,
    pagesInput.value,
    isReadCheckbox.checked,
  );
  resetFields();
  dialog.close();
  renderBooks();
});

renderBooks();
