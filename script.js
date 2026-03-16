const booksList = document.querySelector("#books-list");
const submitBtn = document.querySelector("#submit-btn");
const title = document.querySelector("#title-input");
const author = document.querySelector("#author-input");
const pages = document.querySelector("#pages-input");
const read = document.querySelector("#read-checkbox");
const dialog = document.querySelector("dialog");

let myLibrary = [
   new Book("Where the Crawdads Sing", "Delia Owens", 384, true),
   new Book("The Midnight Library", "Matt Haig", 304, false),
   new Book("The Vanishing Half", "Brit Bennett", 352, true),
   new Book("Project Hail Mary", "Andy Weir", 496, false),
   new Book("Lessons in Chemistry", "Bonnie Garmus", 400, true),
];

function Book(title = "", author = "", pages = 0, read = false) {
   if (!new.target) {
      throw Error("You must use the 'new' operator to call the constructor");
   }

   this.id = crypto.randomUUID();
   this.title = title;
   this.author = author;
   this.pages = pages;
   this.read = read;
}

Book.prototype.changeReadBool = function() {
   this.read = !this.read;
};

function renderBooks() {
   booksList.innerHTML = "";
   for (let i = 0; i < myLibrary.length; i++) {
      const element = myLibrary[i];
      const bookId = element.id;
      const li = document.createElement("li");
      const span = document.createElement("span");
      const div = document.createElement("div");
      const deleteBtn = document.createElement("button");
      const changeRead = document.createElement("button");
      deleteBtn.innerText = "Delete"
      changeRead.innerText = "Read Status"
      deleteBtn.addEventListener("click", () => {
         deleteBook(bookId);
      });
      changeRead.addEventListener("click", () => {
         element.changeReadBool();
         renderBooks();
      })
      span.innerHTML = `<h2>${element.title}</h2>
      <h3>${element.author}</h3>
      <p>${element.pages} pages</p>
      <p>Read: ${element.read ? "Yes" : "No"}</p>`;
      div.classList.add("book-buttons")
      div.append(deleteBtn, changeRead);
      li.append(span, div);
      li.classList.add("book-card");
      booksList.append(li);
   }
}



submitBtn.addEventListener("click", (e) => {
   e.preventDefault();
   const isRead = read.checked
   addBookToLibrary(title.value, author.value, pages.value, isRead);
   title.value = ""
   author.value = ""
   pages.value = ""
   read.checked = false
   dialog.close();
   renderBooks();
});

function addBookToLibrary(title = "", author = "", pages = 0, read = false) {
   const newBook = new Book(title, author, pages, read);
   myLibrary.push(newBook);
}

function deleteBook(id) {
   const deleted = myLibrary.filter((book) => book.id !== id);
   myLibrary = deleted;
   renderBooks();
}

console.log(myLibrary);


renderBooks();
