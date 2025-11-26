import {createElement} from '../framework/render.js';

function createFormAddBookComponentTemplate() {
  return `
    <form class="add-book-form" aria-label="Форма добавления книги">
      <div class="add-book__input-wrapper">
        <label for="add-book">Новая книга</label>
        <input type="text" name="book-title" id="add-book" placeholder="Название книги..." required>
      </div>
      <button class="add-book__button button" type="submit">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10.0833" y="3.66663" width="1.83333" height="14.6667" fill="white" />
          <rect x="18.3333" y="10.0833" width="1.83333" height="14.6667" transform="rotate(90 18.3333 10.0833)"
            fill="white" />
        </svg>
        <span>Добавить</span>
      </button>
    </form>
  `;
}

export default class FormAddBookComponent {
  getTemplate() {
    return createFormAddBookComponentTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }

removeElement() {
  if (this.element) {
    this.element.remove();
    this.element = null;
  }
}
}