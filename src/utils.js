// Простая функция для генерации уникального ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Функция для клонирования объекта
export const cloneObject = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};