const myLibrary= [];

function Book(title, author, pages) {
  this.title = title;
  this.author = author;
  this.pages = pages;
}

// const soles = new Book("soles", "pether smith", 455, "yes");

// console.log(soles.info);

// console.log(Object.getPrototypeOf(soles) === Book.prototype);

// console.log(soles.valueOf());
// Book.prototype.sayHello = function () {
//   console.log("hello im the book ghost");
// };
// console.log(Object.getPrototypeOf(Book));
 
function addBook(title,author, pages){
 const newBook = new Book(title, author, pages);
 newBook.id=crypto.randomUUID()
 myLibrary.push(newBook)

}
addBook('el pana','jhon smith',457)
addBook('ostras en el mar','andrea bocely',68)
addBook('el cazador de aguilas','edmundo amador',1022)
addBook('parque sangriento en el bronx','alauda marx',265)
addBook('trinidad y su acordeon','jbusty redsox',187)
console.log(myLibrary);

