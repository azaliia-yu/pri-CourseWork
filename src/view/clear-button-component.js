import {createElement} from '../framework/render.js';

function createClearButtonComponentTemplate() {
  return `
    <button class="btn clear-btn" type="button">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span>Очистить корзину</span>
    </button>
  `;
}

export default class ClearButtonComponent {
  getTemplate() {
    return createClearButtonComponentTemplate();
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