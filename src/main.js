import AppPresenter from './presenter/app-presenter.js';
import BookModel from './model/book-model.js';
import BooksApiService from './books-api-service.js';

const bodyContainer = document.querySelector('.board-app');
const pageContainer = document.querySelector('.page');

// ЗАМЕНИТЕ НА ВАШ РЕАЛЬНЫЙ URL С MOCKAPI
const END_POINT = "https://6927167226e7e41498fceb75.mockapi.io";
console.log('Инициализация приложения с endpoint:', END_POINT);

const booksApiService = new BooksApiService(END_POINT);

const bookModel = new BookModel({
  booksApiService: booksApiService
});

const appPresenter = new AppPresenter({
  bookModel: bookModel,
  appContainer: pageContainer
});

// Обработка глобальных ошибок
window.addEventListener('error', (event) => {
  console.error('Глобальная ошибка:', event.error);
});

appPresenter.init().catch(error => {
  console.error('Критическая ошибка при запуске приложения:', error);
});


