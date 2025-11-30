import BookNotesComponent from '../view/book-notes-component.js';
import {render} from '../framework/render.js';

export default class BookNotesPresenter {
  #bookModel = null;
  #notesContainer = null;
  #notesComponent = null;
  #book = null;
  #onNotesClose = null;

  constructor({bookModel, notesContainer, onNotesClose}) {
    this.#bookModel = bookModel;
    this.#notesContainer = notesContainer;
    this.#onNotesClose = onNotesClose;
  }

  init(book) {
    this.#book = book;
    this.#renderNotes();
  }

  destroy() {
    if (this.#notesComponent) {
      this.#notesComponent.removeElement();
      this.#notesComponent = null;
    }
    if (this.#notesContainer && this.#notesContainer.parentNode) {
      this.#notesContainer.remove();
    }
  }

  #renderNotes() {
    this.#notesComponent = new BookNotesComponent(this.#book);
    
    this.#notesContainer.innerHTML = '';
    render(this.#notesComponent, this.#notesContainer);

    this.#notesComponent.setAddNoteHandler(this.#handleAddNote.bind(this));
    this.#notesComponent.setUpdateNoteHandler(this.#handleUpdateNote.bind(this));
    this.#notesComponent.setDeleteNoteHandler(this.#handleDeleteNote.bind(this));
    this.#notesComponent.setSaveAllHandler(this.#handleSaveAll.bind(this));
    this.#notesComponent.setCancelHandler(this.#handleCancel.bind(this));
  }

  async #handleAddNote(noteText) {
    try {
      await this.#bookModel.addNote(this.#book.id, noteText);
      this.#book = this.#bookModel.getBookById(this.#book.id);
      this.#notesComponent.update(this.#book);
      this.#reestablishHandlers();
    } catch (error) {
      console.error('Ошибка при добавлении заметки:', error);
      alert('Не удалось добавить заметку');
    }
  }

  async #handleUpdateNote(noteId, noteText) {
    try {
      await this.#bookModel.updateNote(this.#book.id, noteId, noteText);
      this.#book = this.#bookModel.getBookById(this.#book.id);
      this.#notesComponent.update(this.#book);
      this.#reestablishHandlers();
    } catch (error) {
      console.error('Ошибка при обновлении заметки:', error);
      alert('Не удалось обновить заметку');
    }
  }

  async #handleDeleteNote(noteId) {
    try {
      await this.#bookModel.deleteNote(this.#book.id, noteId);
      this.#book = this.#bookModel.getBookById(this.#book.id);
      this.#notesComponent.update(this.#book);
      this.#reestablishHandlers();
    } catch (error) {
      console.error('Ошибка при удалении заметки:', error);
      alert('Не удалось удалить заметку');
    }
  }

  async #handleSaveAll(notes) {
    try {
      for (const note of notes) {
        await this.#bookModel.updateNote(this.#book.id, note.id, note.text);
      }
      this.#book = this.#bookModel.getBookById(this.#book.id);
      alert('Все изменения сохранены');
    } catch (error) {
      console.error('Ошибка при сохранении заметок:', error);
      alert('Не удалось сохранить все изменения');
    }
  }

  #handleCancel() {
    this.#onNotesClose();
    this.destroy();
  }

  #reestablishHandlers() {
    this.#notesComponent.setAddNoteHandler(this.#handleAddNote.bind(this));
    this.#notesComponent.setUpdateNoteHandler(this.#handleUpdateNote.bind(this));
    this.#notesComponent.setDeleteNoteHandler(this.#handleDeleteNote.bind(this));
    this.#notesComponent.setSaveAllHandler(this.#handleSaveAll.bind(this));
    this.#notesComponent.setCancelHandler(this.#handleCancel.bind(this));
  }
}