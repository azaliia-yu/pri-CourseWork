import {createElement} from '../framework/render.js';
import { BookStatus, BookStatusTitle } from '../const.js';

function createHeaderComponentTemplate() {
  return `
    <header>
    <header>
      <div class="logo-container">
        <img src="images/logo.png" alt="Goodreads logo" class="logo">
      </div>
      <div class="top-controls">
        <div class="search">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <path d="M21 21l-4.35-4.35" stroke="#6b6b6b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="#6b6b6b" stroke-width="1.8"/>
          </svg>
          <input type="text" placeholder="Название книги..." id="search-input">
        </div>
        
        <button class="btn add" id="add-book-btn">Добавить книгу</button>
        
        <select class="filter-select" id="filter-select">
          <option value="">Все книги</option>
          <option value="author">По автору (А-Я)</option>
          <option value="rating">По рейтингу (5-0)</option>
          <option value="status">По статусу</option>
        </select>
        
        <button class="btn reset" id="reset-filters-btn">Сбросить фильтры</button>
      </div>
    </header>
  `;
}

export default class HeaderComponent {
  getTemplate() {
    return createHeaderComponentTemplate();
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

  setSearchHandler(callback) {
    if (!this.element) return;
    
    const searchInput = this.element.querySelector('#search-input');
    searchInput.addEventListener('input', (evt) => {
      callback(evt.target.value);
    });
  }

  setAddBookHandler(callback) {
    if (!this.element) return;
    
    const addButton = this.element.querySelector('#add-book-btn');
    addButton.addEventListener('click', callback);
  }

  setFilterHandler(callback) {
    if (!this.element) return;
    
    const filterSelect = this.element.querySelector('#filter-select');
    filterSelect.addEventListener('change', (evt) => {
      callback(evt.target.value);
    });
  }

  setResetHandler(callback) {
    if (!this.element) return;
    
    const resetButton = this.element.querySelector('#reset-filters-btn');
    resetButton.addEventListener('click', callback);
  }

  // Метод для сброса значений в форме
  resetFilters() {
    if (!this.element) return;
    
    const searchInput = this.element.querySelector('#search-input');
    const filterSelect = this.element.querySelector('#filter-select');
    
    searchInput.value = '';
    filterSelect.value = '';
  }
}