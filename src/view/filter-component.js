import {createElement} from '../framework/render.js';
import { BookStatus, BookStatusTitle } from '../const.js';

function createFilterComponentTemplate(currentFilters = {}) {
  const { author = '', rating = '', status = '', title = '' } = currentFilters;

  return `
    <div class="filter-panel">
      <h3>Фильтры</h3>
      
      <div class="filter-group">
        <label for="filter-title">По названию</label>
        <input type="text" id="filter-title" name="title" value="${title}" placeholder="Название книги...">
      </div>

      <div class="filter-group">
        <label for="filter-author">По автору</label>
        <input type="text" id="filter-author" name="author" value="${author}" placeholder="Имя автора...">
      </div>

      <div class="filter-group">
        <label for="filter-rating">Минимальный рейтинг</label>
        <select id="filter-rating" name="rating">
          <option value="">Любой рейтинг</option>
          ${Array.from({length: 5}, (_, i) => `
            <option value="${i+1}" ${rating === String(i+1) ? 'selected' : ''}>${i+1} ⭐ и выше</option>
          `).join('')}
        </select>
      </div>

      <div class="filter-group">
        <label for="filter-status">Статус чтения</label>
        <select id="filter-status" name="status">
          <option value="">Все статусы</option>
          ${Object.entries(BookStatusTitle).map(([value, text]) => `
            <option value="${value}" ${status === value ? 'selected' : ''}>${text}</option>
          `).join('')}
        </select>
      </div>

      <div class="filter-buttons">
        <button type="button" class="btn apply-filters">Применить фильтры</button>
        <button type="button" class="btn clear-filters">Сбросить</button>
      </div>
    </div>
  `;
}

export default class FilterComponent {
  constructor(currentFilters = {}) {
    this.currentFilters = currentFilters;
  }

  getTemplate() {
    return createFilterComponentTemplate(this.currentFilters);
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

  setFilterChangeHandler(callback) {
    if (!this.element) return;

    const applyBtn = this.element.querySelector('.apply-filters');
    const clearBtn = this.element.querySelector('.clear-filters');

    const getFilterValues = () => {
      return {
        title: this.element.querySelector('#filter-title').value,
        author: this.element.querySelector('#filter-author').value,
        rating: this.element.querySelector('#filter-rating').value,
        status: this.element.querySelector('#filter-status').value
      };
    };

    applyBtn.addEventListener('click', () => {
      callback(getFilterValues());
    });

    clearBtn.addEventListener('click', () => {
      // Сброс значений фильтров
      this.element.querySelector('#filter-title').value = '';
      this.element.querySelector('#filter-author').value = '';
      this.element.querySelector('#filter-rating').value = '';
      this.element.querySelector('#filter-status').value = '';
      callback({});
    });

    // Добавляем обработчики на Enter в полях ввода
    const inputs = this.element.querySelectorAll('input');
    inputs.forEach(input => {
      input.addEventListener('keypress', (evt) => {
        if (evt.key === 'Enter') {
          callback(getFilterValues());
        }
      });
    });
  }
}