const library=[];

function Book(author, title, pages, read){
    this.author=author;
    this.title=title;
    this.pages=pages;
    this.read=read;
    this.id=crypto.randomUUID();
};

function addBook(author, title, pages, read){
    const book= new Book(author, title, pages, read);
    library.push(book);
    displayBook(book);
};

function displayBook(book){
    const bookDiv=document.createElement("div");
    bookDiv.setAttribute("class", "book");
    bookDiv.setAttribute("data-id", `${book.id}`);
    const title=document.createElement("div");
    title.textContent=book.title;
    bookDiv.appendChild(title);
    const author=document.createElement("div");
    author.textContent=book.author;
    bookDiv.appendChild(author);
    const pages=document.createElement("div");
    pages.textContent=book.pages + " Pages";
    bookDiv.appendChild(pages);
    const read=document.createElement("div");
    if (book.read){
        read.textContent="Read";
    }else {
        read.textContent="Not Read"
    };
    bookDiv.appendChild(read);
    const buttonDivs=document.createElement("div");
    buttonDivs.setAttribute("class", "bookButtons");
    const xButton=document.createElement("button");
    xButton.textContent="X";
    xButton.addEventListener("click", ()=>removeBook(book))
    buttonDivs.appendChild(xButton);
    const readButton=document.createElement("button");
    readButton.textContent="Read";
    readButton.addEventListener("click", ()=>readBook(book))
    buttonDivs.appendChild(readButton);
    bookDiv.appendChild(buttonDivs);
    libraryGrid.appendChild(bookDiv);
};

function removeBook(book){
    const bookDiv=document.querySelectorAll(".book");
    Array.from(bookDiv);
    for (let i of bookDiv){
        console.log(i);
        if (i.getAttribute("data-id")==book.id){
            i.remove()
        };
    };
};

function readBook(book){
    book.read = !book.read;
    const bookDiv=document.querySelectorAll(".book");
    Array.from(bookDiv);
    for (i of bookDiv){
        if (i.getAttribute("data-id")==book.id){
            if (book.read){
                i.children[3].textContent="Read"
            } else {
                i.children[3].textContent="Not Read"
            };
        };
    };
};

function closeDialog(){
    dialogTitle.value=null;
    dialogAuthor.value=null;
    dialogPages.value=false;
    dialogRead.checked=false;
    dialogRead.value="";
    dialog.close();
}

function submitDialog(event){
    event.preventDefault();
    console.log(dialogRead.value);
    addBook(dialogAuthor.value, dialogTitle.value,
         dialogPages.value, dialogRead.value);
    closeDialog();
};

function read(){
    if (dialogRead.value){
        dialogRead.value="";
    } else{
        dialogRead.value=true;
    };
};

const dialog=document.querySelector("dialog");

const addButton=document.querySelector(".header button");
addButton.addEventListener("click", function(){ dialog.showModal()})

const dialogTitle=document.querySelector("#title");
const dialogAuthor=document.querySelector("#author");
const dialogPages=document.querySelector("#pages");
const dialogRead=document.querySelector("#read");
const dialogForm=document.querySelector("dialog form");
const dialogSubmit=document.querySelector(".submit");
const dialogCancel=document.querySelector(".cancel");
const libraryGrid=document.querySelector(".libraryGrid");

dialogRead.addEventListener("click", read)
dialogCancel.addEventListener("click", closeDialog)
dialogSubmit.addEventListener("click", submitDialog)
