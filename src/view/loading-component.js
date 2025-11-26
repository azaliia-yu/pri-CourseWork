import {createElement} from '../framework/render.js';

function createLoadingComponentTemplate() {
  return `
    <div class="loading">
      <div class="loading-spinner"></div>
      <p>Загрузка книг...</p>
    </div>
  `;
}

export default class LoadingComponent {
  getTemplate() {
    return createLoadingComponentTemplate();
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