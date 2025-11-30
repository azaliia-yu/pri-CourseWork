import {createElement} from '../framework/render.js';

function createBookNotesComponentTemplate(book) {
  const { title, notes = [] } = book;

  return `
    <div class="book-notes-modal">
      <div class="book-notes-form" data-book-id="${book.id}">
        <h3>Заметки к книге "${title}"</h3>
        
        <div class="notes-list">
          ${notes.length > 0 ? notes.map(note => `
            <div class="note-item" data-note-id="${note.id}">
              <div class="note-header">
                <span class="note-date">${new Date(note.createdAt).toLocaleDateString()}</span>
                <button type="button" class="btn-note-delete" data-note-id="${note.id}">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
              </div>
              <textarea class="note-text" placeholder="Введите текст заметки..." rows="3">${note.text}</textarea>
              <button type="button" class="btn-note-update" data-note-id="${note.id}">Сохранить</button>
            </div>
          `).join('') : `
            <div class="no-notes">Пока нет заметок</div>
          `}
        </div>

        <div class="new-note-section">
          <h4>Добавить новую заметку</h4>
          <textarea class="new-note-text" placeholder="Введите текст новой заметки..." rows="3"></textarea>
          <button type="button" class="btn-note-add">Добавить заметку</button>
        </div>

        <div class="notes-form-buttons">
          <button type="button" class="btn btn-primary save-all-notes">Сохранить все изменения</button>
          <button type="button" class="btn btn-secondary cancel-notes">Закрыть</button>
        </div>
      </div>
    </div>
  `;
}

export default class BookNotesComponent {
  constructor(book) {
    this.book = book;
  }

  getTemplate() {
    return createBookNotesComponentTemplate(this.book);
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

  setAddNoteHandler(callback) {
    if (!this.element) return;
    
    const addButton = this.element.querySelector('.btn-note-add');
    if (addButton) {
      addButton.addEventListener('click', () => {
        const textarea = this.element.querySelector('.new-note-text');
        const text = textarea.value.trim();
        if (text) {
          callback(text);
          textarea.value = ''; 
        }
      });
    }
  }

  setUpdateNoteHandler(callback) {
    if (!this.element) return;
    
    this.element.addEventListener('click', (evt) => {
      if (evt.target.classList.contains('btn-note-update')) {
        const noteId = evt.target.dataset.noteId;
        const noteItem = this.element.querySelector(`[data-note-id="${noteId}"]`);
        const textarea = noteItem.querySelector('.note-text');
        const text = textarea.value.trim();
        if (text) {
          callback(noteId, text);
        }
      }
    });
  }

  setDeleteNoteHandler(callback) {
    if (!this.element) return;
    
    this.element.addEventListener('click', (evt) => {
      if (evt.target.classList.contains('btn-note-delete') || 
          evt.target.closest('.btn-note-delete')) {
        const noteId = evt.target.dataset.noteId || evt.target.closest('.btn-note-delete').dataset.noteId;
        if (confirm('Удалить эту заметку?')) {
          callback(noteId);
        }
      }
    });
  }

  setSaveAllHandler(callback) {
    if (!this.element) return;
    
    const saveButton = this.element.querySelector('.save-all-notes');
    if (saveButton) {
      saveButton.addEventListener('click', () => {
        const notes = this.getAllNotes();
        callback(notes);
      });
    }
  }

  setCancelHandler(callback) {
    if (!this.element) return;
    
    const cancelButton = this.element.querySelector('.cancel-notes');
    if (cancelButton) {
      cancelButton.addEventListener('click', callback);
    }

    const modal = this.element.querySelector('.book-notes-modal');
    if (modal) {
      modal.addEventListener('click', (evt) => {
        if (evt.target === modal) {
          callback();
        }
      });
    }
  }

  getAllNotes() {
    if (!this.element) return [];
    
    const noteItems = this.element.querySelectorAll('.note-item');
    return Array.from(noteItems).map(item => {
      return {
        id: item.dataset.noteId,
        text: item.querySelector('.note-text').value
      };
    });
  }

  update(book) {
    this.book = book;
    const newElement = createElement(this.getTemplate());
    if (this.element && this.element.parentNode) {
      this.element.parentNode.replaceChild(newElement, this.element);
    }
    this.element = newElement;
  }
}