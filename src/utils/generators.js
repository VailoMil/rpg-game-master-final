/**
 * generators.js - Модуль для генерации игрового контента
 * D&D стиль - расширенные списки имен, фамилий, рас, классов
 */

// ========== ИМЕНА (увеличенное количество) ==========
const maleNames = [
  'Арагорн', 'Боромир', 'Вильгельм', 'Гендальф', 'Дейнерис', 'Ереван', 'Жерар', 'Зигфрид', 'Иллидан', 'Карл',
  'Леонард', 'Мерлин', 'Нео', 'Орландо', 'Персиваль', 'Ричард', 'Сигурд', 'Торин', 'Ульрик', 'Фабиан',
  'Артур', 'Бернард', 'Виктор', 'Грегор', 'Дмитрий', 'Егор', 'Зигмунд', 'Иван', 'Конрад', 'Людвиг',
  'Максимилиан', 'Николай', 'Оскар', 'Павел', 'Рудольф', 'Сергей', 'Томас', 'Фредерик', 'Харальд', 'Цезарь'
];

const femaleNames = [
  'Арвен', 'Бриенна', 'Вала', 'Галадриэль', 'Дейнерис', 'Елена', 'Жанна', 'Злата', 'Ирма', 'Кассандра',
  'Ледиана', 'Моргана', 'Ниэль', 'Офелия', 'Пенелопа', 'Ровена', 'Серена', 'Тиффани', 'Урсула', 'Фрея',
  'Анна', 'Беатрис', 'Виктория', 'Грета', 'Дарья', 'Ева', 'Жаклин', 'Зоя', 'Изабель', 'Клара',
  'Людмила', 'Маргарита', 'Наталья', 'Ольга', 'Полина', 'Раиса', 'Светлана', 'Татьяна', 'Ульяна', 'Фаина'
];

// ========== ФАМИЛИИ (увеличенное количество) ==========
const surnames = [
  'Стальной', 'Теневой', 'Огненный', 'Ветреный', 'Каменный', 'Мудрый', 'Храбрый', 'Темный', 'Светлый',
  'Буревестник', 'Громовержец', 'Драконоборец', 'Златогрив', 'Искрометный', 'Ледяной', 'Меченосец', 'Ночной',
  'Орлиный', 'Пепельный', 'Рассветный', 'Серебряный', 'Тихий', 'Утренний', 'Холодный', 'Цветущий', 'Шепчущий',
  'Бессмертный', 'Волшебный', 'Грозный', 'Доблестный', 'Железный', 'Забытый', 'Изумрудный', 'Кровавый'
];

// ========== КЛАССЫ (D&D стиль) ==========
const classes = [
  'Воин', 'Маг', 'Вор', 'Лучник', 'Жрец', 'Друид', 'Паладин', 'Бард',
  'Варвар', 'Чародей', 'Колдун', 'Монах', 'Следопыт', 'Изобретатель', 'Некромант', 'Шаман',
  'Паладин Света', 'Темный Рыцарь', 'Магический Лучник', 'Духовный Воин', 'Ассасин', 'Элементалист'
];

// ========== РАСЫ (D&D стиль) ==========
const races = [
  'Человек', 'Эльф', 'Гном', 'Дварф', 'Орк', 'Полурослик', 'Драконорожденный',
  'Эльф Высший', 'Эльф Лесной', 'Эльф Темный', 'Дварф Горный', 'Дварф Холмов',
  'Полуэльф', 'Полуорк', 'Тифлинг', 'Ааракокра', 'Гном Лесной', 'Гном Скальный',
  'Кенку', 'Табакси', 'Тритон', 'Фейри', 'Голиаф', 'Аасимар'
];

// ========== ЧЕРТЫ ХАРАКТЕРА ==========
const traits = [
  'Храбрый', 'Мудрый', 'Хитрый', 'Сильный', 'Быстрый', 'Таинственный', 'Благородный',
  'Безумный', 'Верный', 'Гордый', 'Добрый', 'Жестокий', 'Загадочный', 'Игривый',
  'Коварный', 'Ленивый', 'Мечтательный', 'Находчивый', 'Отважный', 'Праведный',
  'Решительный', 'Скромный', 'Терпеливый', 'Упрямый', 'Харизматичный', 'Целеустремленный'
];

// ========== ЛОКАЦИИ ==========
const locations = [
  'Таверна "Дракон и Кубок"', 'Таверна "Веселый Рыцарь"', 'Таверна "Кровавый Граф"',
  'Темный лес', 'Дремучий лес', 'Лес Древних Друидов',
  'Горный перевал', 'Перевал Мертвых', 'Тропа Драконов',
  'Древние руины', 'Забытый Храм', 'Разрушенная Крепость',
  'Подземелье забытого короля', 'Пещеры Судьбы', 'Лабиринт Минотавра',
  'Портовый город', 'Вольный город', 'Порт Пиратов',
  'Храм древних богов', 'Святилище Света', 'Храм Тьмы',
  'Академия магии', 'Школа Воинов', 'Гильдия Воров',
  'Королевский дворец', 'Цитадель', 'Замок Дракона',
  'Пещера троллей', 'Логово Гоблинов', 'Гнездо Грифона',
  'Вулкан', 'Замерзшие земли', 'Пустошь', 'Болото Печали'
];

// ========== СОБЫТИЯ ==========
const events = [
  { title: 'Встреча с торговцем', description: 'Вы встречаете странствующего торговца с редкими товарами.', type: 'encounter' },
  { title: 'Засада', description: 'На вас нападают разбойники!', type: 'combat' },
  { title: 'Таинственная находка', description: 'Вы находите древний артефакт.', type: 'discovery' },
  { title: 'Странная погода', description: 'Начинается необычная гроза.', type: 'weather' },
  { title: 'Встреча с духом', description: 'Перед вами появляется призрак прошлого.', type: 'supernatural' },
  { title: 'Спасение', description: 'Вы слышите крики о помощи.', type: 'quest' },
  { title: 'Тайная комната', description: 'Вы обнаруживаете потайную комнату.', type: 'discovery' },
  { title: 'Проклятие', description: 'На вас накладывают проклятие.', type: 'curse' },
  { title: 'Помощь', description: 'Местный житель просит о помощи.', type: 'quest' },
  { title: 'Магический портал', description: 'Перед вами открывается портал в другой мир.', type: 'magical' },
  { title: 'Нападение монстра', description: 'На лагерь нападает огромный зверь!', type: 'combat' },
  { title: 'Сокровище', description: 'Вы находите сундук с золотом.', type: 'discovery' },
  { title: 'Состязание', description: 'Местные жители устраивают турнир.', type: 'encounter' },
  { title: 'Божественное знамение', description: 'Небеса посылают знак.', type: 'supernatural' },
  { title: 'Чума', description: 'В городе вспыхивает эпидемия.', type: 'curse' }
];

// ========== СОБЫТИЕ ПО УМОЛЧАНИЮ ==========
const DEFAULT_EVENT = {
  title: 'Обычный день',
  description: 'Ничего особенного не происходит.',
  type: 'normal'
};

// ========== ПЕРСОНАЖ ПО УМОЛЧАНИЮ ==========
const DEFAULT_CHARACTER = {
  id: null,
  name: 'Странник',
  class: 'Искатель приключений',
  race: 'Человек',
  trait: 'Таинственный',
  level: 1,
  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10,
  hp: 20,
  gender: 'male'
};

// ========== ФУНКЦИИ ==========

/**
 * Генерация случайного имени
 * @param {string} gender - пол ('male' или 'female')
 */
export const generateName = (gender = 'male') => {
  const names = gender === 'male' ? maleNames : femaleNames;
  const name = names[Math.floor(Math.random() * names.length)];
  const surname = surnames[Math.floor(Math.random() * surnames.length)];
  return `${name} ${surname}`;
};

/**
 * Генерация полного персонажа со всеми характеристиками
 */
export const generateCharacter = () => {
  try {
    const gender = Math.random() > 0.5 ? 'male' : 'female';
    
    const character = {
      id: Date.now() + Math.random(),
      name: generateName(gender),
      class: classes[Math.floor(Math.random() * classes.length)],
      race: races[Math.floor(Math.random() * races.length)],
      trait: traits[Math.floor(Math.random() * traits.length)],
      level: Math.floor(Math.random() * 10) + 1,
      // Характеристики по системе 3d6 (3-18)
      strength: Math.floor(Math.random() * 16) + 3,
      dexterity: Math.floor(Math.random() * 16) + 3,
      constitution: Math.floor(Math.random() * 16) + 3,
      intelligence: Math.floor(Math.random() * 16) + 3,
      wisdom: Math.floor(Math.random() * 16) + 3,
      charisma: Math.floor(Math.random() * 16) + 3,
      hp: Math.floor(Math.random() * 50) + 20,
      gender: gender,
    };
    
    // Проверка на валидность
    if (!character.name || !character.class) {
      throw new Error('Invalid character generated');
    }
    
    return character;
  } catch (error) {
    console.error('Error generating character:', error);
    return { ...DEFAULT_CHARACTER, id: Date.now() + Math.random() };
  }
};

/**
 * Генерация случайного события
 */
export const generateEvent = () => {
  try {
    if (!events || events.length === 0) return DEFAULT_EVENT;
    return events[Math.floor(Math.random() * events.length)];
  } catch (error) {
    console.error('Error generating event:', error);
    return DEFAULT_EVENT;
  }
};

/**
 * Генерация случайной локации
 */
export const generateLocation = () => {
  return locations[Math.floor(Math.random() * locations.length)] || 'Неизвестная локация';
};

/**
 * Бросок кубика
 * @param {number} sides - количество граней
 * @param {number} count - количество бросков
 */
export const rollDice = (sides, count = 1) => {
  try {
    const results = [];
    let total = 0;
    for (let i = 0; i < count; i++) {
      const roll = Math.floor(Math.random() * sides) + 1;
      results.push(roll);
      total += roll;
    }
    return { results, total };
  } catch (error) {
    console.error('Error rolling dice:', error);
    return { results: [1], total: 1 };
  }
};

// Экспорт массивов для возможного использования в других модулях
export const getMaleNames = () => [...maleNames];
export const getFemaleNames = () => [...femaleNames];
export const getSurnames = () => [...surnames];
export const getClasses = () => [...classes];
export const getRaces = () => [...races];
export const getTraits = () => [...traits];
export const getLocations = () => [...locations];
export const getEvents = () => [...events];