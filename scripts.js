
class Book {

    constructor(author, title, pages, read) {
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    };

    static library = [];

    static addBook(author, title, pages, read) {
        const book = new Book(author, title, pages, read);
        Book.library.push(book);
        Display.displayBook(book);
    };

    static removeBook(book) {
        for (let i= Book.library.length-1;i>=0;i--) {
            if (Book.library[i].id== book.id) {
                Book.library.splice(i,1);
            };
        };
    };
};

class Display{

    static addButton = document.querySelector(".header button").addEventListener("click", function () { Dialog.dialog.showModal() });
    static libraryGrid = document.querySelector(".libraryGrid");

    static displayBook(book) {
        const bookDiv = document.createElement("div");
        bookDiv.setAttribute("class", "book");
        bookDiv.setAttribute("data-id", `${book.id}`);
        const title = document.createElement("div");
        title.textContent = book.title;
        bookDiv.appendChild(title);
        const author = document.createElement("div");
        author.textContent = book.author;
        bookDiv.appendChild(author);
        const pages = document.createElement("div");
        pages.textContent = book.pages + " Pages";
        bookDiv.appendChild(pages);
        const read = document.createElement("div");
        if (book.read) {
            read.textContent = "Read";
        } else {
            read.textContent = "Not Read"
        };
        bookDiv.appendChild(read);
        const buttonDivs = document.createElement("div");
        buttonDivs.setAttribute("class", "bookButtons");
        const xButton = document.createElement("button");
        xButton.textContent = "X";
        xButton.addEventListener("click", () => Display.removeBook(book))
        buttonDivs.appendChild(xButton);
        const readButton = document.createElement("button");
        readButton.textContent = "Read";
        readButton.addEventListener("click", () => Display.readBook(book))
        buttonDivs.appendChild(readButton);
        bookDiv.appendChild(buttonDivs);
        Display.libraryGrid.appendChild(bookDiv);

    };

    static removeBook(book) {
        const bookDiv = document.querySelectorAll(".book");
        Array.from(bookDiv);
        for (let i of bookDiv) {
            console.log(i);
            if (i.getAttribute("data-id") == book.id) {
                i.remove()
            };
        };
        Book.removeBook(book);
    };

    static readBook(book) {
        book.read = !book.read;
        const bookDiv = document.querySelectorAll(".book");
        Array.from(bookDiv);
        for (i of bookDiv) {
            if (i.getAttribute("data-id") == book.id) {
                if (book.read) {
                    i.children[3].textContent = "Read"
                } else {
                    i.children[3].textContent = "Not Read"
                };
            };
        };
    };
};

class Dialog{

    static dialog = document.querySelector("dialog");
    static dialogTitle = document.querySelector("#title");
    static dialogAuthor = document.querySelector("#author");
    static dialogPages = document.querySelector("#pages");
    static dialogRead = document.querySelector("#read");
    static dialogForm = document.querySelector("dialog form");
    static dialogSubmit = document.querySelector(".submit");
    static dialogCancel = document.querySelector(".cancel");

    static listen(){
        Dialog.dialogRead.addEventListener("click", Dialog.read);
        Dialog.dialogSubmit.addEventListener("click", Dialog.submitDialog);
        Dialog.dialogCancel.addEventListener("click", Dialog.closeDialog);
    };

    static closeDialog() {
        Dialog.dialogTitle.value = null;
        Dialog.dialogAuthor.value = null;
        Dialog.dialogPages.value = false;
        Dialog.dialogRead.checked = false;
        Dialog.dialogRead.value = "";
        Dialog.dialog.close();
    };

    static submitDialog(event) {
        event.preventDefault();
        console.log(Dialog.dialogRead.value);
        Book.addBook(Dialog.dialogAuthor.value, Dialog.dialogTitle.value,
            Dialog.dialogPages.value, Dialog.dialogRead.value);
        Dialog.closeDialog();
    };

    static read() {
        console.log(Dialog.dialogRead)
        if (Dialog.dialogRead.value) {
            Dialog.dialogRead.value = "";
        } else {
            Dialog.dialogRead.value = true;
        };
    };
};

Dialog.listen()







