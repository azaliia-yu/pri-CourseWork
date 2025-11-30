import {createElement} from '../framework/render.js';

function createBookComponentTemplate(book) {
  const {id, title, author, rating, cover, notes = [], status} = book;
  
  const stars = Array.from({length: 5}, (_, index) => 
    `<span class="star ${index >= rating ? 'empty' : ''}"></span>`
  ).join('');

  const statusText = getStatusText(status);
  const notesCount = Array.isArray(notes) ? notes.length : 0;

  return `
    <article class="card" data-book-id="${id}">
      <div class="cover">
        <img src="${cover}" alt="Обложка ${title}" 
             onerror="this.src='images/covers/default-cover.jpg'">
      </div>
      <div class="card-body">
        <div class="title">${title}</div>
        <div class="author">${author}</div>
        <div class="stars">${stars}</div>
        <div class="meta status-${status}">${statusText}</div>
        <div class="notes-info">
          <span class="notes-count">Заметок: ${notesCount}</span>
          ${notesCount > 0 ? '<span class="notes-preview"></span>' : ''}
        </div>
      </div>
      <div class="card-actions">
        <button class="small-btn edit" data-book-id="${id}">Изменить</button>
        <button class="small-btn notes" data-book-id="${id}">Заметки</button>
        <button class="small-btn delete" data-book-id="${id}">Удалить</button>
      </div>
    </article>
  `;
}

function getStatusText(status) {
  const statusMap = {
    'read': 'Прочитана',
    'reading': 'Читаю',
    'want_to_read': 'Хочу прочитать',
    'deferred': 'Отложена'
  };
  return statusMap[status] || status;
}

export default class BookComponent {
  constructor(book) {
    this.book = book;
  }

  getTemplate() {
    return createBookComponentTemplate(this.book);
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

  setEditClickHandler(callback) {
    if (!this.element) return;
    
    const editBtn = this.element.querySelector('.edit');
    editBtn.addEventListener('click', (evt) => {
      evt.preventDefault();
      callback(this.book.id);
    });
  }

  setDeleteClickHandler(callback) {
    if (!this.element) return;
    
    const deleteBtn = this.element.querySelector('.delete');
    deleteBtn.addEventListener('click', (evt) => {
      evt.preventDefault();
      if (confirm(`Вы уверены, что хотите удалить книгу "${this.book.title}"?`)) {
        callback(this.book.id);
      }
    });
  }

  setNotesClickHandler(callback) {
    if (!this.element) return;
    
    const notesBtn = this.element.querySelector('.notes');
    notesBtn.addEventListener('click', (evt) => {
      evt.preventDefault();
      callback(this.book.id);
    });
  }
}