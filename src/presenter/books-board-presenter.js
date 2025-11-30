import BookListComponent from '../view/book-list-component.js';
import BookComponent from '../view/book-component.js';
import {render} from '../framework/render.js';
import {BookStatus, BookStatusTitle} from '../const.js';

export default class BooksBoardPresenter {
  #bookModel = null;
  #boardContainer = null;
  #books = [];
  #onEditClick = null;
  #onDeleteClick = null;
  #onNotesClick = null; 
  #currentSearchQuery = '';
  #currentSortType = '';

  constructor({bookModel, boardContainer, onEditClick, onDeleteClick, onNotesClick}) {
    this.#bookModel = bookModel;
    this.#boardContainer = boardContainer;
    this.#onEditClick = onEditClick;
    this.#onDeleteClick = onDeleteClick;
    this.#onNotesClick = onNotesClick; 
  }

  init(searchQuery = '', sortType = '') {
    console.log('BooksBoardPresenter init с параметрами:', {searchQuery, sortType});
    this.#currentSearchQuery = searchQuery;
    this.#currentSortType = sortType;
    this.#updateBooks();
    this.#renderBoard();
  }

  #updateBooks() {
    this.#books = this.#bookModel.getFilteredAndSortedBooks(
      this.#currentSearchQuery, 
      this.#currentSortType
    );
    console.log('Обновлены книги:', this.#books.length);
  }

  #renderBoard() {
    console.log('Рендерим доску с', this.#books.length, 'книгами');
    this.#clearBoard();

    if (this.#books.length === 0) {
      this.#renderEmptyState();
      return;
    }

    if (this.#currentSortType === 'status') {
      this.#renderBooksByStatus();
    } else {
      this.#renderAllBooks();
    }
  }

  #renderBooksByStatus() {
    const booksByStatus = {
      [BookStatus.READ]: this.#books.filter(book => book.status === BookStatus.READ),
      [BookStatus.READING]: this.#books.filter(book => book.status === BookStatus.READING),
      [BookStatus.WANT_TO_READ]: this.#books.filter(book => book.status === BookStatus.WANT_TO_READ),
      [BookStatus.DEFERRED]: this.#books.filter(book => book.status === BookStatus.DEFERRED)
    };

    Object.entries(booksByStatus).forEach(([status, books]) => {
      if (books.length > 0) {
        this.#renderBookList(status, BookStatusTitle[status], books);
      }
    });
  }

  #renderAllBooks() {
    const title = this.#getListTitle();
    this.#renderBookList('all', title, this.#books);
  }

  #getListTitle() {
    const titles = {
      '': 'Все книги',
      'author': 'Книги по авторам (А-Я)',
      'rating': 'Книги по рейтингу (5-0)',
      'status': 'Книги по статусу'
    };
    
    if (this.#currentSearchQuery) {
      const baseTitle = titles[this.#currentSortType] || 'Все книги';
      return `${baseTitle} (найдено по запросу: "${this.#currentSearchQuery}")`;
    }
    
    return titles[this.#currentSortType] || 'Все книги';
  }


  #renderEmptyState() {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    
    let message = 'Книги не найдены';
    let description = 'Попробуйте изменить параметры поиска или добавьте новую книгу';
    
    if (this.#currentSearchQuery) {
      message = 'По вашему запросу ничего не найдено';
      description = `Попробуйте изменить поисковый запрос: "${this.#currentSearchQuery}"`;
    } else if (this.#currentSortType) {
      message = 'Нет книг, соответствующих фильтру';
      description = 'Попробуйте изменить параметры фильтрации';
    }
    
    emptyState.innerHTML = `
      <h3>${message}</h3>
      <p>${description}</p>
      <button class="btn reset" id="empty-state-reset">Показать все книги</button>
    `;
    
    this.#boardContainer.appendChild(emptyState);
    
    const resetBtn = emptyState.querySelector('#empty-state-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const resetEvent = new CustomEvent('resetFilters', {
          detail: { source: 'emptyState' }
        });
        this.#boardContainer.dispatchEvent(resetEvent);
      });
    }
  }

  #clearBoard() {
    this.#boardContainer.innerHTML = '';
  }

  #renderBookList(id, title, books) {
    const bookListComponent = new BookListComponent(title, books.length);
    const bookListContainer = bookListComponent.getElement().querySelector('.books-container');
    
    render(bookListComponent, this.#boardContainer);

    books.forEach((book) => {
      const bookComponent = new BookComponent(book);
      render(bookComponent, bookListContainer);
      
      bookComponent.setEditClickHandler(this.#onEditClick);
      bookComponent.setDeleteClickHandler(this.#onDeleteClick);
      bookComponent.setNotesClickHandler(this.#onNotesClick); 
    });
  }
}