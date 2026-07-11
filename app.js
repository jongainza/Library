const myLibrary= [];
const form = document.querySelector('.form' )
const library = document.querySelector('.library')



function Book(title, author, pages,readed) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readed=readed;
}

// const soles = new Book("soles", "pether smith", 455, "yes");

// console.log(soles.info);

// console.log(Object.getPrototypeOf(soles) === Book.prototype);

// console.log(soles.valueOf());
// Book.prototype.sayHello = function () {
//   console.log("hello im the book ghost");
// };
// console.log(Object.getPrototypeOf(Book));
 
function addBook(title,author, pages, readed){
 const newBook = new Book(title, author, pages, readed);
 newBook.id=crypto.randomUUID()
 myLibrary.push(newBook)
 updateMyLibrary(myLibrary)

}
function updateMyLibrary(arr) {

 let formData = ` <caption>
     books in library
    </caption>
    <tr>
     <th>title</th>
     <th>author</th>
     <th>pages</th>
     <th>readed</th>
    </tr>`;
 for (const book of arr){
  formData+= `<tr>
     <td>${book.title}</td>
     <td>${book.author}</td>
     <td>${book.pages}</td>
     <td>${book.readed}</td>
    </tr>`
}

console.log(formData);
library.innerHTML=formData

}

addBook('el pana','jhon smith',457,'yes')
addBook('ostras en el mar','andrea bocely',68,'yes')
addBook('el cazador de aguilas','edmundo amador',1022,'no')
addBook('parque sangriento en el bronx','alauda marx',265,'yes')
addBook('trinidad y su acordeon','jbusty redsox',187,'no')
console.log(myLibrary);

