import {createElement} from '../framework/render.js';
import { BookStatus, BookStatusTitle } from '../const.js';

const AVAILABLE_COVERS = [
  'images/covers/default-cover.jpg',
  'images/covers/cover1.jpg',
  'images/covers/cover2.jpg',
  'images/covers/cover3.jpg',
  'images/covers/cover4.jpg',
  'images/covers/cover5.jpg',
  'images/covers/cover6.jpg'
];

function createBookFormComponentTemplate(book = null, isEditing = false) {
  const { title = '', author = '', rating = 3, status = BookStatus.WANT_TO_READ, cover = AVAILABLE_COVERS[0] } = book || {};

  return `
    <div class="book-form-modal">
      <form class="book-form" data-book-id="${book?.id || ''}">
        <h3>${isEditing ? 'Редактировать книгу' : 'Добавить новую книгу'}</h3>
        
        <div class="form-group">
          <label for="book-title">Название книги *</label>
          <input type="text" id="book-title" name="title" value="${title}" required>
        </div>

        <div class="form-group">
          <label for="book-author">Автор *</label>
          <input type="text" id="book-author" name="author" value="${author}" required>
        </div>

        <div class="form-group">
          <label for="book-rating">Рейтинг</label>
          <div class="rating-selector">
            ${[1, 2, 3, 4, 5].map(i => `
              <input type="radio" id="rating-${i}" name="rating" value="${i}" ${rating === i ? 'checked' : ''}>
              <label for="rating-${i}" class="star-label">${i} ⭐</label>
            `).join('')}
          </div>
        </div>

        <div class="form-group">
          <label for="book-status">Статус чтения</label>
          <select id="book-status" name="status">
            ${Object.entries(BookStatusTitle).map(([value, text]) => `
              <option value="${value}" ${status === value ? 'selected' : ''}>${text}</option>
            `).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Выберите обложку</label>
          <div class="cover-selection">
            ${AVAILABLE_COVERS.map((coverPath, index) => `
              <label class="cover-option ${cover === coverPath ? 'selected' : ''}">
                <input type="radio" name="cover" value="${coverPath}" ${cover === coverPath ? 'checked' : ''}>
                <img src="${coverPath}" alt="Обложка ${index + 1}" class="cover-preview">
                <span class="cover-check">✓</span>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- УБРАНО ПОЛЕ ЗАМЕТОК - они теперь в отдельном окне -->

        <div class="form-buttons">
          <button type="submit" class="btn btn-primary">
            ${isEditing ? 'Сохранить изменения' : 'Добавить книгу'}
          </button>
          <button type="button" class="btn btn-secondary cancel-btn">
            Отмена
          </button>
        </div>
      </form>
    </div>
  `;
}

export default class BookFormComponent {
  constructor(book = null, isEditing = false) {
    this.book = book;
    this.isEditing = isEditing;
  }

  getTemplate() {
    return createBookFormComponentTemplate(this.book, this.isEditing);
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

  setFormSubmitHandler(callback) {
    if (!this.element) return;
    
    const form = this.element.querySelector('.book-form');
    form.addEventListener('submit', (evt) => {
      evt.preventDefault();
      const formData = new FormData(form);
      
      const bookData = {
        title: formData.get('title'),
        author: formData.get('author'),
        rating: parseInt(formData.get('rating')),
        status: formData.get('status'),
        cover: formData.get('cover')
      };

      callback(bookData, this.book?.id);
    });

    this.#setupCoverSelection();
  }

  #setupCoverSelection() {
    const coverOptions = this.element.querySelectorAll('.cover-option');
    coverOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        coverOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        const radio = option.querySelector('input[type="radio"]');
        radio.checked = true;
      });
    });
  }

  setCancelHandler(callback) {
    if (!this.element) return;
    
    const cancelBtn = this.element.querySelector('.cancel-btn');
    cancelBtn.addEventListener('click', (evt) => {
      evt.preventDefault();
      callback();
    });

    const modal = this.element.querySelector('.book-form-modal');
    modal.addEventListener('click', (evt) => {
      if (evt.target === modal) {
        callback();
      }
    });
  }
}