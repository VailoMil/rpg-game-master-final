/**
 * config.js - Конфигурация приложения
 */

export const config = {
  appName: 'Книга Мастеров',
  version: '1.0.0',
  buildNumber: 1,
  
  // Хранилище
  storageKeys: {
    stories: 'rpg_stories',
    sessions: 'rpg_sessions',
    settings: 'rpg_settings',
    media: 'rpg_media',
  },
  
  // Настройки по умолчанию
  defaultSettings: {
    theme: 'dark',
    soundEnabled: true,
    vibrationsEnabled: true,
    autoSave: true,
    fontSize: 'medium',
    offlineMode: true,
  },
  
  // Настройки автосохранения
  autoSave: {
    enabled: true,
    interval: 30000, // 30 секунд
    debounceDelay: 2000, // 2 секунды для заметок
  },
  
  // Поддерживаемые форматы файлов
  supportedFormats: {
    images: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    audio: ['mp3', 'wav', 'm4a', 'ogg'],
  },
  
  // Ссылки
  links: {
    privacy: 'https://rpgmaster.app/privacy',
    terms: 'https://rpgmaster.app/terms',
    support: 'mailto:support@rpgmaster.app',
    website: 'https://rpgmaster.app',
  },
};