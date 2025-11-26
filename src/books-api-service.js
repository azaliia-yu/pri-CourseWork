import ApiService from './framework/api-service.js';

const Method = {
  GET: 'GET',
  PUT: 'PUT',
  POST: 'POST',
  DELETE: 'DELETE',
};

export default class BooksApiService extends ApiService {
  get books() {
    console.log('Запрос книг с сервера...');
    return this._load({url: 'books'})
      .then(ApiService.parseResponse)
      .then(books => {
        console.log('Получены книги с сервера:', books);
        return books;
      })
      .catch(error => {
        console.error('Ошибка при загрузке книг:', error);
        throw error;
      });
  }

  addBook(book) {
    console.log('Добавление книги на сервер:', book);
    return this._load({
      url: 'books',
      method: Method.POST,
      body: JSON.stringify(book),
      headers: new Headers({'Content-Type': 'application/json'}),
    })
      .then(ApiService.parseResponse);
  }

  updateBook(book) {
    console.log('Обновление книги на сервере:', book);
    return this._load({
      url: `books/${book.id}`,
      method: Method.PUT,
      body: JSON.stringify(book),
      headers: new Headers({'Content-Type': 'application/json'}),
    })
      .then(ApiService.parseResponse);
  }

  deleteBook(id) {
    console.log('Удаление книги с сервера:', id);
    return this._load({
      url: `books/${id}`,
      method: Method.DELETE,
    });
  }
}