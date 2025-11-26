export default class Observable {
  #observers = new Set();

  addObserver(observer) {
    console.log('Добавлен наблюдатель. Всего наблюдателей:', this.#observers.size + 1);
    this.#observers.add(observer);
  }

  removeObserver(observer) {
    console.log('Удален наблюдатель. Всего наблюдателей:', this.#observers.size - 1);
    this.#observers.delete(observer);
  }

  _notify(event, payload) {
    console.log(`Уведомление: ${event}. Наблюдателей: ${this.#observers.size}`);
    this.#observers.forEach((observer) => {
      try {
        observer(event, payload);
      } catch (error) {
        console.error('Ошибка в наблюдателе:', error);
      }
    });
  }
}