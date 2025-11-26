import Observable from '../framework/observable.js';
import { UpdateType, BookStatus } from '../const.js';

export default class BookModel extends Observable {
  #booksApiService = null;
  #books = [];

  constructor({booksApiService}) {
    super();
    this.#booksApiService = booksApiService;
  }

  get books() {
    return this.#books;
  }

  getBookById(id) {
    return this.#books.find(book => book.id === id);
  }

  getBooksByStatus(status) {
    return this.#books.filter(book => book.status === status);
  }

  getBooksByStatuses() {
    return {
      [BookStatus.READ]: this.getBooksByStatus(BookStatus.READ),
      [BookStatus.READING]: this.getBooksByStatus(BookStatus.READING),
      [BookStatus.WANT_TO_READ]: this.getBooksByStatus(BookStatus.WANT_TO_READ),
      [BookStatus.DEFERRED]: this.getBooksByStatus(BookStatus.DEFERRED)
    };
  }

async init() {
  try {
    console.log('Начинаем загрузку книг...');
    const books = await this.#booksApiService.books;
    console.log('Книги загружены:', books);
    this.#books = books.map(this.#adaptToClient);
    console.log('Адаптировано книг:', this.#books.length);
    this._notify(UpdateType.INIT);
    console.log('Уведомление INIT отправлено');
  } catch(err) {
    console.error('Ошибка при загрузке книг:', err);
    this.#books = [];
    // Все равно уведомляем о завершении инициализации
    this._notify(UpdateType.INIT);
  }
}

  async addBook(bookData) {
    try {
      const adaptedBook = this.#adaptToServer(bookData);
      const createdBook = await this.#booksApiService.addBook(adaptedBook);
      const finalBook = this.#adaptToClient(createdBook);
      
      this.#books.push(finalBook);
      this._notify(UpdateType.MINOR, finalBook); // Убедитесь, что это есть
      return finalBook;
    } catch (err) {
      console.error('Ошибка при добавлении книги на сервер:', err);
      throw err;
    }
  }

  async updateBook(bookId, updateData) {
    const index = this.#books.findIndex(book => book.id === bookId);

    if (index === -1) {
      throw new Error('Книга не найдена');
    }

    try {
      const updatedBook = {
        ...this.#books[index],
        ...updateData
      };
      const adaptedBook = this.#adaptToServer(updatedBook);
      const responseBook = await this.#booksApiService.updateBook(adaptedBook);
      const finalBook = this.#adaptToClient(responseBook);
      
      this.#books[index] = finalBook;
      this._notify(UpdateType.PATCH, finalBook); // Убедитесь, что это есть
      return finalBook;
    } catch (err) {
      console.error('Ошибка при обновлении книги на сервер:', err);
      throw err;
    }
  }

  async deleteBook(bookId) {
    const index = this.#books.findIndex(book => book.id === bookId);

    if (index === -1) {
      throw new Error('Книга не найдена');
    }

    try {
      await this.#booksApiService.deleteBook(bookId);
      this.#books.splice(index, 1);
      this._notify(UpdateType.MINOR); // Убедитесь, что это есть
    } catch (err) {
      console.error('Ошибка при удалении книги с сервера:', err);
      throw err;
    }
  }

  getFilteredAndSortedBooks(searchQuery = '', sortType = '') {
    let filteredBooks = this.getBooksBySearch(searchQuery);
    return this.getSortedBooks(sortType, filteredBooks);
  }

  getBooksBySearch(searchQuery) {
    if (!searchQuery || searchQuery.trim() === '') {
      return this.#books;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return this.#books.filter(book => 
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
    );
  }

  getSortedBooks(sortType, booksToSort = this.#books) {
    const books = [...booksToSort];
    
    switch (sortType) {
      case 'author':
        return books.sort((a, b) => a.author.localeCompare(b.author));
        
      case 'rating':
        return books.sort((a, b) => b.rating - a.rating);
        
      case 'status':
        const statusOrder = {
          [BookStatus.WANT_TO_READ]: 1,
          [BookStatus.READING]: 2, 
          [BookStatus.READ]: 3,
          [BookStatus.DEFERRED]: 4
        };
        return books.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
        
      default:
        return books;
    }
  }

  #adaptToClient(book) {
    const adaptedBook = {
      ...book,
      rating: parseInt(book.rating) || 3,
      cover: book.cover || 'images/cover1.png',
      notes: book.notes || '',
      addedDate: book.addedDate || new Date().toISOString()
    };

    return adaptedBook;
  }

  #adaptToServer(book) {
    const adaptedBook = {
      ...book,
      rating: book.rating.toString()
    };

    return adaptedBook;
  }
}