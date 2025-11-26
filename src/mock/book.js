// Используем простые строковые ID вместо nanoid
const books = [
  {
    id: 'book-1',
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    rating: 5,
    status: 'read',
    cover: 'images/cover1.png',
    notes: 'Великая книга о добре и зле. Особенно впечатлил образ Воланда.',
    addedDate: '2024-01-15'
  },
  {
    id: 'book-2',
    title: '1984',
    author: 'Джордж Оруэлл',
    rating: 4,
    status: 'read',
    cover: 'images/cover2.png',
    notes: 'Антиутопия, ставшая реальностью. Big Brother is watching you.',
    addedDate: '2024-02-10'
  },
  {
    id: 'book-3',
    title: 'Три товарища',
    author: 'Эрих Мария Ремарк',
    rating: 5,
    status: 'reading',
    cover: 'images/cover3.png',
    notes: 'О дружбе и любви в послевоенной Германии.',
    addedDate: '2024-03-01'
  },
  {
    id: 'book-4',
    title: 'Маленький принц',
    author: 'Антуан де Сент-Экзюпери',
    rating: 5,
    status: 'want_to_read',
    cover: 'images/cover4.png',
    notes: 'Философская сказка для всех возрастов.',
    addedDate: '2024-03-05'
  },
  {
    id: 'book-5',
    title: 'Собрание сочинений: Шерлок Холмс',
    author: 'Артур Конан Дойл',
    rating: 4,
    status: 'reading',
    cover: 'images/cover1.png',
    notes: 'Детективные истории, которые никогда не стареют.',
    addedDate: '2024-02-20'
  },
  {
    id: 'book-6',
    title: 'Война и мир',
    author: 'Лев Толстой',
    rating: 3,
    status: 'deferred',
    cover: 'images/cover2.png',
    notes: 'Русская классика, требует времени и внимания.',
    addedDate: '2024-01-30'
  },
  {
    id: 'book-7',
    title: 'Гарри Поттер и философский камень',
    author: 'Джоан Роулинг',
    rating: 5,
    status: 'read',
    cover: 'images/cover1.png',
    notes: 'Фэнтези для всех возрастов. Начало великой саги.',
    addedDate: '2024-02-15'
  },
  {
    id: 'book-8',
    title: 'Преступление и наказание',
    author: 'Федор Достоевский',
    rating: 4,
    status: 'want_to_read',
    cover: 'images/cover2.png',
    notes: 'Психологический роман о преступлении и совести.',
    addedDate: '2024-03-10'
  },
  {
    id: 'book-9',
    title: 'Алхимик',
    author: 'Пауло Коэльо',
    rating: 4,
    status: 'deferred',
    cover: 'images/cover1.png',
    notes: 'Путешествие к себе и своей мечте.',
    addedDate: '2024-02-28'
  }
];

export { books };