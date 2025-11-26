import {createElement} from '../framework/render.js';

function createBookListComponentTemplate(title, count, searchQuery = '') {
  const showSearchBadge = searchQuery && searchQuery.trim() !== '';
  
  return `
    <div class="books-list">
      <div class="list-header">
        <h2 class="list-title">
          ${title}
          ${showSearchBadge ? `<span class="search-badge">поиск: "${searchQuery}"</span>` : ''}
        </h2>
        ${count !== undefined ? `<span class="book-count">${count}</span>` : ''}
      </div>
      <div class="books-container"></div>
    </div>
  `;
}

export default class BookListComponent {
  constructor(title, count, searchQuery = '') {
    this.title = title;
    this.count = count;
    this.searchQuery = searchQuery;
  }

  getTemplate() {
    return createBookListComponentTemplate(this.title, this.count, this.searchQuery);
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