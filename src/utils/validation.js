/**
 * validation.js - Утилиты для валидации данных
 */

export const validateStory = (story) => {
  const errors = [];
  
  if (!story.title || story.title.trim() === '') {
    errors.push('Название истории обязательно');
  }
  
  if (story.title && story.title.length > 100) {
    errors.push('Название не должно превышать 100 символов');
  }
  
  if (story.description && story.description.length > 500) {
    errors.push('Описание не должно превышать 500 символов');
  }
  
  if (story.content && story.content.length > 10000) {
    errors.push('Содержание не должно превышать 10000 символов');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateSession = (session) => {
  const errors = [];
  
  if (!session.name || session.name.trim() === '') {
    errors.push('Название сессии обязательно');
  }
  
  if (session.name && session.name.length > 50) {
    errors.push('Название не должно превышать 50 символов');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateFileName = (fileName) => {
  const invalidChars = /[<>:"/\\|?*]/g;
  if (invalidChars.test(fileName)) {
    return {
      isValid: false,
      error: 'Имя файла содержит недопустимые символы',
    };
  }
  
  if (fileName.length > 100) {
    return {
      isValid: false,
      error: 'Имя файла не должно превышать 100 символов',
    };
  }
  
  return { isValid: true };
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
  if (!email || email.trim() === '') {
    return { isValid: false, error: 'Email обязателен' };
  }
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Введите корректный email' };
  }
  return { isValid: true };
};

export const sanitizeFileName = (fileName) => {
  return fileName
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/\s+/g, '_')
    .substring(0, 100);
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};