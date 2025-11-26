import BookFormComponent from '../view/book-form-component.js';
import {render, RenderPosition} from '../framework/render.js';

export default class BookFormPresenter {
  #bookModel = null;
  #formContainer = null;
  #formComponent = null;
  #onFormSubmit = null;
  #onFormCancel = null;

  constructor({bookModel, formContainer, onFormSubmit, onFormCancel}) {
    this.#bookModel = bookModel;
    this.#formContainer = formContainer;
    this.#onFormSubmit = onFormSubmit;
    this.#onFormCancel = onFormCancel;
  }

  init(book = null) {
    this.#renderForm(book);
  }

  destroy() {
    if (this.#formComponent) {
      this.#formComponent.removeElement();
      this.#formComponent = null;
    }
    if (this.#formContainer) {
      this.#formContainer.remove();
    }
  }

  #renderForm(book = null) {
    const isEditing = !!book;
    this.#formComponent = new BookFormComponent(book, isEditing);
    
    render(this.#formComponent, this.#formContainer);

    this.#formComponent.setFormSubmitHandler((bookData, bookId) => {
      this.#onFormSubmit(bookData, bookId);
      this.destroy();
    });

    this.#formComponent.setCancelHandler(() => {
      this.#onFormCancel();
      this.destroy();
    });
  }
}