import {createElement} from '../framework/render.js';

function createBookBoardComponentTemplate() {
  return `<section class="taskboard"></section>`;
}

export default class BookBoardComponent {
  getTemplate() {
    return createBookBoardComponentTemplate();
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