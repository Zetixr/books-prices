class Book {
  constructor(name, countPages, price) {
    this.name = name;
    this.count_pages = countPages;
    this.price = price;
  }
}

// 2. Создаем 5 объектов класса Book с тестовыми данными
const books = [
  new Book("JavaScript for Beginners", 350, 150000),
  new Book("Python Programming", 500, 200000),
  new Book("Clean Code", 464, 180000),
  new Book("C++ Programming Masterclass", 600, 250000),
  new Book("The Pragmatic Programmer", 320, 160000)
]

const totalPages = books.reduce((sum,book) => sum + book.count_pages, 0)
const totalPrice = books.reduce((sum,book) => sum + book.price, 0)

const avaragePagePrice = totalPrice/totalPages

console.log("Цены до изменений");
books.forEach(book => console.log(`${book.name}: ${book.price}`))

books.forEach(book => {
  if(book.name.toLowerCase().includes("programming")){
    book.price *= 2
  }
})

console.log("Цены после изменения");
books.forEach(book => console.log(`${book.name}: ${book.price}`);
)
