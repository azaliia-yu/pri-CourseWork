import BooksBoardPresenter from './books-board-presenter.js';
import BookFormPresenter from './book-form-presenter.js';
import HeaderComponent from '../view/header-component.js';
import LoadingComponent from '../view/loading-component.js';
import {render} from '../framework/render.js';
import { UpdateType } from '../const.js';
import BookNotesPresenter from './book-notes-presenter.js'; 


export default class AppPresenter {
  #bookModel = null;
  #appContainer = null;
  #booksBoardPresenter = null;
  #bookFormPresenter = null;
  #headerComponent = null;
  #loadingComponent = null;
  #currentSearchQuery = '';
  #currentSortType = '';
  #bookNotesPresenter = null;

  constructor({bookModel, appContainer}) {
    this.#bookModel = bookModel;
    this.#appContainer = appContainer;
  }

  async init() {
    this.#showLoading();
    
    this.#bookModel.addObserver(this.#handleModelChange.bind(this));
    
    try {
      await this.#bookModel.init();
    } catch (error) {
      console.error('Ошибка при инициализации приложения:', error);
      this.#hideLoading();
      this.#renderErrorState();
      return;
    }
  }

  #handleModelChange(updateType, payload) {
    console.log(`AppPresenter: получено обновление типа ${updateType}`, payload);
    
    switch (updateType) {
      case UpdateType.INIT:
        this.#hideLoading();
        this.#renderHeader();
        this.#renderBooksBoard();
        break;
        
      case UpdateType.MINOR:
      case UpdateType.PATCH:
      case UpdateType.MAJOR:
        if (this.#booksBoardPresenter) {
          this.#booksBoardPresenter.init(this.#currentSearchQuery, this.#currentSortType);
        }
        break;
    }
  }

  #showLoading() {
    this.#loadingComponent = new LoadingComponent();
    render(this.#loadingComponent, this.#appContainer);
  }

  #hideLoading() {
    if (this.#loadingComponent) {
      this.#loadingComponent.getElement().remove();
      this.#loadingComponent.removeElement();
      this.#loadingComponent = null;
    }
  }

  #renderErrorState() {
    const errorState = document.createElement('div');
    errorState.className = 'empty-state';
    errorState.innerHTML = `
      <h3>Ошибка загрузки</h3>
      <p>Не удалось загрузить данные. Проверьте подключение к интернету и попробуйте обновить страницу.</p>
      <button class="btn" onclick="window.location.reload()">Обновить страницу</button>
    `;
    this.#appContainer.appendChild(errorState);
  }

  #renderHeader() {
    this.#headerComponent = new HeaderComponent();
    render(this.#headerComponent, this.#appContainer);

    this.#headerComponent.setSearchHandler(this.#handleSearch.bind(this));
    this.#headerComponent.setAddBookHandler(this.#handleAddBookClick.bind(this));
    this.#headerComponent.setFilterHandler(this.#handleFilterChange.bind(this));
    this.#headerComponent.setResetHandler(this.#handleResetFilters.bind(this));
  }

#renderBooksBoard() {
    const existingBoard = this.#appContainer.querySelector('.taskboard');
    if (existingBoard) {
      existingBoard.remove();
    }
    
    const boardContainer = document.createElement('div');
    boardContainer.className = 'taskboard';
    this.#appContainer.appendChild(boardContainer);
    
    this.#booksBoardPresenter = new BooksBoardPresenter({
      bookModel: this.#bookModel,
      boardContainer: boardContainer,
      onEditClick: this.#handleEditClick.bind(this),
      onDeleteClick: this.#handleDeleteClick.bind(this),
      onNotesClick: this.#handleNotesClick.bind(this) 
    });

    this.#booksBoardPresenter.init(this.#currentSearchQuery, this.#currentSortType);
  }

  #handleNotesClick(bookId) {
    const book = this.#bookModel.getBookById(bookId);
    if (book) {
      this.#showBookNotes(book);
    }
  }

#showBookNotes(book) {
  const existingNotes = this.#appContainer.querySelector('.book-notes-modal');
  if (existingNotes) {
    existingNotes.remove();
  }

  if (this.#bookNotesPresenter) {
    this.#bookNotesPresenter.destroy();
    this.#bookNotesPresenter = null;
  }

  const notesContainer = document.createElement('div');
  this.#appContainer.appendChild(notesContainer);

  this.#bookNotesPresenter = new BookNotesPresenter({
    bookModel: this.#bookModel,
    notesContainer: notesContainer,
    onNotesClose: this.#handleNotesClose.bind(this)
  });

  this.#bookNotesPresenter.init(book);
}

  #handleNotesClose() {
  }

  #handleSearch(searchQuery) {
    this.#currentSearchQuery = searchQuery;
    if (this.#booksBoardPresenter) {
      this.#booksBoardPresenter.init(this.#currentSearchQuery, this.#currentSortType);
    }
  }

  #handleFilterChange(sortType) {
    this.#currentSortType = sortType;
    if (this.#booksBoardPresenter) {
      this.#booksBoardPresenter.init(this.#currentSearchQuery, this.#currentSortType);
    }
  }

  #handleResetFilters() {
    this.#currentSearchQuery = '';
    this.#currentSortType = '';
    if (this.#headerComponent) {
      this.#headerComponent.resetFilters();
    }
    if (this.#booksBoardPresenter) {
      this.#booksBoardPresenter.init(this.#currentSearchQuery, this.#currentSortType);
    }
  }

  #handleAddBookClick() {
    this.#showBookForm();
  }

  #handleEditClick(bookId) {
    const book = this.#bookModel.getBookById(bookId);
    if (book) {
      this.#showBookForm(book);
    }
  }

  async #handleDeleteClick(bookId) {
    try {
      await this.#bookModel.deleteBook(bookId);
    } catch (error) {
      console.error('Ошибка при удалении книги:', error);
      alert('Не удалось удалить книгу. Попробуйте еще раз.');
    }
  }

  #showBookForm(book = null) {
    const existingForm = this.#appContainer.querySelector('.book-form-modal');
    if (existingForm) {
      existingForm.remove();
    }

    const formContainer = document.createElement('div');
    this.#appContainer.appendChild(formContainer);

    this.#bookFormPresenter = new BookFormPresenter({
      bookModel: this.#bookModel,
      formContainer: formContainer,
      onFormSubmit: this.#handleFormSubmit.bind(this),
      onFormCancel: this.#handleFormCancel.bind(this)
    });

    this.#bookFormPresenter.init(book);
  }

  async #handleFormSubmit(bookData, bookId = null) {
    try {
      if (bookId) {
        await this.#bookModel.updateBook(bookId, bookData);
      } else {
        await this.#bookModel.addBook(bookData);
      }
    } catch (error) {
      console.error('Ошибка при сохранении книги:', error);
      alert('Не удалось сохранить книгу. Попробуйте еще раз.');
    }
  }

  #handleFormCancel() {
    const existingForm = this.#appContainer.querySelector('.book-form-modal');
    if (existingForm) {
      existingForm.remove();
    }
  }
}