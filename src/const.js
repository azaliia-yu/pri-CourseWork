export const BookStatus = {
  READ: 'read',
  READING: 'reading',
  WANT_TO_READ: 'want_to_read',
  DEFERRED: 'deferred'
};

export const BookStatusTitle = {
  [BookStatus.READ]: 'Прочитанные',
  [BookStatus.READING]: 'Читаю сейчас',
  [BookStatus.WANT_TO_READ]: 'Хочу прочитать',
  [BookStatus.DEFERRED]: 'Отложенные'
};

export const UserAction = {
  UPDATE_BOOK: 'UPDATE_BOOK',
  ADD_BOOK: 'ADD_BOOK',
  DELETE_BOOK: 'DELETE_BOOK'
};

export const UpdateType = {
  INIT: 'INIT',
  PATCH: 'PATCH',
  MINOR: 'MINOR',
  MAJOR: 'MAJOR'
};

export const FilterType = {
  ALL: 'all',
  BY_AUTHOR: 'author',
  BY_RATING: 'rating',
  BY_STATUS: 'status',
  BY_TITLE: 'title'
};

export const NoteAction = {
  ADD_NOTE: 'ADD_NOTE',
  UPDATE_NOTE: 'UPDATE_NOTE', 
  DELETE_NOTE: 'DELETE_NOTE'
};