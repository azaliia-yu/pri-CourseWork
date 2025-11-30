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
      this.#books = books.map(this.#adaptToClient.bind(this));
      console.log('Адаптировано книг:', this.#books.length);
      this._notify(UpdateType.INIT);
      console.log('Уведомление INIT отправлено');
    } catch(err) {
      console.error('Ошибка при загрузке книг:', err);
      this.#books = [];
      this._notify(UpdateType.INIT);
    }
  }

  async addNote(bookId, noteText) {
    const book = this.getBookById(bookId);
    if (!book) {
      throw new Error('Книга не найдена');
    }

    if (!noteText || noteText.trim() === '') {
      throw new Error('Текст заметки не может быть пустым');
    }

    const newNote = {
      id: this.#generateNoteId(),
      text: noteText.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const currentNotes = book.notes || [];
    const updatedNotes = [...currentNotes, newNote];

    const updatedBook = {
      ...book,
      notes: updatedNotes,
      updatedAt: new Date().toISOString()
    };

    return await this.updateBook(bookId, updatedBook);
  }

  async updateNote(bookId, noteId, noteText) {
    const book = this.getBookById(bookId);
    if (!book) {
      throw new Error('Книга не найдена');
    }

    if (!noteText || noteText.trim() === '') {
      throw new Error('Текст заметки не может быть пустым');
    }

    const currentNotes = book.notes || [];
    const noteExists = currentNotes.some(note => note.id === noteId);
    if (!noteExists) {
      throw new Error('Заметка не найдена');
    }

    const updatedNotes = currentNotes.map(note => 
      note.id === noteId 
        ? { ...note, text: noteText.trim(), updatedAt: new Date().toISOString() }
        : note
    );

    const updatedBook = {
      ...book,
      notes: updatedNotes,
      updatedAt: new Date().toISOString()
    };

    return await this.updateBook(bookId, updatedBook);
  }

  async deleteNote(bookId, noteId) {
    const book = this.getBookById(bookId);
    if (!book) {
      throw new Error('Книга не найдена');
    }

    const currentNotes = book.notes || [];
    const noteExists = currentNotes.some(note => note.id === noteId);
    if (!noteExists) {
      throw new Error('Заметка не найдена');
    }

    const updatedNotes = currentNotes.filter(note => note.id !== noteId);
    
    const updatedBook = {
      ...book,
      notes: updatedNotes,
      updatedAt: new Date().toISOString()
    };

    return await this.updateBook(bookId, updatedBook);
  }

  getBookNotes(bookId) {
    const book = this.getBookById(bookId);
    return book ? book.notes || [] : [];
  }

  getNoteById(bookId, noteId) {
    const book = this.getBookById(bookId);
    if (!book) return null;
    return (book.notes || []).find(note => note.id === noteId) || null;
  }

  getNotesCount(bookId) {
    const book = this.getBookById(bookId);
    return book ? (book.notes || []).length : 0;
  }

  async addBook(bookData) {
    try {
      if (!bookData.title || !bookData.author) {
        throw new Error('Название и автор книги обязательны');
      }

      const adaptedBook = this.#adaptToServer(bookData);
      const createdBook = await this.#booksApiService.addBook(adaptedBook);
      const finalBook = this.#adaptToClient(createdBook);
      
      this.#books.push(finalBook);
      this._notify(UpdateType.MINOR, finalBook);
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
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      
      const adaptedBook = this.#adaptToServer(updatedBook);
      const responseBook = await this.#booksApiService.updateBook(adaptedBook);
      const finalBook = this.#adaptToClient(responseBook);
      
      this.#books[index] = finalBook;
      this._notify(UpdateType.PATCH, finalBook);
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
      this._notify(UpdateType.MINOR);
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

  #generateNoteId() {
    return `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

#adaptToClient(book) {
  let notes = [];
  
  if (typeof book.notes === 'string' && book.notes.trim() !== '') {
    try {
      const parsedNotes = JSON.parse(book.notes);
      if (Array.isArray(parsedNotes)) {
        notes = parsedNotes.map(note => ({
          id: note.id || this.#generateNoteId(),
          text: note.text || '',
          createdAt: note.createdAt || book.addedDate || new Date().toISOString(),
          updatedAt: note.updatedAt || book.addedDate || new Date().toISOString()
        }));
      } else {
        notes = [{
          id: this.#generateNoteId(),
          text: book.notes,
          createdAt: book.addedDate || new Date().toISOString(),
          updatedAt: book.addedDate || new Date().toISOString()
        }];
      }
    } catch (error) {
      console.warn('Не удалось распарсить заметки, создаем новую заметку из строки:', error);
      notes = [{
        id: this.#generateNoteId(),
        text: book.notes,
        createdAt: book.addedDate || new Date().toISOString(),
        updatedAt: book.addedDate || new Date().toISOString()
      }];
    }
  } else if (Array.isArray(book.notes)) {
    notes = book.notes.map(note => ({
      id: note.id || this.#generateNoteId(),
      text: note.text || '',
      createdAt: note.createdAt || book.addedDate || new Date().toISOString(),
      updatedAt: note.updatedAt || book.addedDate || new Date().toISOString()
    }));
  }

  const defaultCover = 'images/covers/default-cover.jpg';
  
  const adaptedBook = {
    ...book,
    rating: parseInt(book.rating) || 3,
    cover: book.cover && book.cover.trim() !== '' ? book.cover : defaultCover,
    notes: notes,
    addedDate: book.addedDate || new Date().toISOString(),
    updatedAt: book.updatedAt || new Date().toISOString()
  };

  return adaptedBook;
}

  #adaptToServer(book) {
    let notesString = '';
    if (Array.isArray(book.notes)) {
      try {
        notesString = JSON.stringify(book.notes);
      } catch (error) {
        console.error('Ошибка при преобразовании заметок в JSON:', error);
        notesString = '';
      }
    } else if (typeof book.notes === 'string') {
      notesString = book.notes;
    }

    const adaptedBook = {
      ...book,
      rating: book.rating.toString(),
      notes: notesString  
    };

    return adaptedBook;
  }
}