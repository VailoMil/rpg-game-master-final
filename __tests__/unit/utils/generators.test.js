import {
  generateName,
  generateCharacter,
  generateEvent,
  generateLocation,
  rollDice,
  getMaleNames,
  getFemaleNames,
  getSurnames,
  getClasses,
  getRaces,
  getTraits,
  getLocations,
  getEvents,
} from '../../../src/utils/generators';

describe('Модуль генераторов', () => {
  
  describe('generateName', () => {
    test('генерирует имя мужского пола', () => {
      const name = generateName('male');
      expect(name).toBeDefined();
      expect(typeof name).toBe('string');
      expect(name.split(' ').length).toBe(2);
    });

    test('генерирует имя женского пола', () => {
      const name = generateName('female');
      expect(name).toBeDefined();
      expect(typeof name).toBe('string');
    });

    test('по умолчанию генерирует мужское имя', () => {
      const name = generateName();
      expect(name).toBeDefined();
      expect(typeof name).toBe('string');
    });
  });

  describe('generateCharacter', () => {
    test('генерирует полного персонажа со всеми полями', () => {
      const character = generateCharacter();
      
      const requiredFields = [
        'id', 'name', 'class', 'race', 'trait', 'level',
        'strength', 'dexterity', 'constitution',
        'intelligence', 'wisdom', 'charisma', 'hp', 'gender'
      ];
      
      requiredFields.forEach(field => {
        expect(character).toHaveProperty(field);
      });
    });

    test('уровень персонажа в диапазоне 1-10', () => {
      for (let i = 0; i < 50; i++) {
        const character = generateCharacter();
        expect(character.level).toBeGreaterThanOrEqual(1);
        expect(character.level).toBeLessThanOrEqual(10);
      }
    });

    test('характеристики в диапазоне 3-18', () => {
      const stats = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
      
      for (let i = 0; i < 20; i++) {
        const character = generateCharacter();
        stats.forEach(stat => {
          expect(character[stat]).toBeGreaterThanOrEqual(3);
          expect(character[stat]).toBeLessThanOrEqual(18);
        });
      }
    });

    test('здоровье в диапазоне 20-70', () => {
      for (let i = 0; i < 50; i++) {
        const character = generateCharacter();
        expect(character.hp).toBeGreaterThanOrEqual(20);
        expect(character.hp).toBeLessThanOrEqual(70);
      }
    });

    test('класс из списка допустимых классов', () => {
      const validClasses = getClasses();
      for (let i = 0; i < 30; i++) {
        const character = generateCharacter();
        expect(validClasses).toContain(character.class);
      }
    });

    test('раса из списка допустимых рас', () => {
      const validRaces = getRaces();
      for (let i = 0; i < 30; i++) {
        const character = generateCharacter();
        expect(validRaces).toContain(character.race);
      }
    });
  });

  describe('generateEvent', () => {
    test('генерирует событие с корректными полями', () => {
      const event = generateEvent();
      expect(event).toHaveProperty('title');
      expect(event).toHaveProperty('description');
      expect(event).toHaveProperty('type');
      expect(typeof event.title).toBe('string');
      expect(typeof event.description).toBe('string');
    });

    test('тип события один из допустимых', () => {
      const validTypes = ['encounter', 'combat', 'discovery', 'weather', 'supernatural', 'quest', 'curse', 'magical', 'normal'];
      
      for (let i = 0; i < 30; i++) {
        const event = generateEvent();
        expect(validTypes).toContain(event.type);
      }
    });
  });

  describe('generateLocation', () => {
    test('генерирует строку с названием локации', () => {
      const location = generateLocation();
      expect(typeof location).toBe('string');
      expect(location.length).toBeGreaterThan(0);
    });

    test('локация из списка допустимых локаций', () => {
      const validLocations = getLocations();
      for (let i = 0; i < 30; i++) {
        const location = generateLocation();
        expect(validLocations).toContain(location);
      }
    });
  });

  describe('rollDice', () => {
    test('бросок одного кубика возвращает число от 1 до sides', () => {
      const sides = 20;
      const result = rollDice(sides);
      
      expect(result).toHaveProperty('results');
      expect(result).toHaveProperty('total');
      expect(result.results.length).toBe(1);
      expect(result.total).toBe(result.results[0]);
      expect(result.total).toBeGreaterThanOrEqual(1);
      expect(result.total).toBeLessThanOrEqual(sides);
    });

    test('бросок нескольких кубиков', () => {
      const sides = 6;
      const count = 3;
      const result = rollDice(sides, count);
      
      expect(result.results.length).toBe(count);
      expect(result.total).toBe(result.results.reduce((a, b) => a + b, 0));
    });

    test('сумма результатов равна общему значению', () => {
      for (let i = 0; i < 20; i++) {
        const sides = Math.floor(Math.random() * 20) + 2;
        const count = Math.floor(Math.random() * 5) + 1;
        const result = rollDice(sides, count);
        const sum = result.results.reduce((a, b) => a + b, 0);
        expect(result.total).toBe(sum);
      }
    });
  });

  describe('Списки данных', () => {
    test('список мужских имён не пуст', () => {
      const names = getMaleNames();
      expect(names.length).toBeGreaterThan(0);
    });

    test('список женских имён не пуст', () => {
      const names = getFemaleNames();
      expect(names.length).toBeGreaterThan(0);
    });

    test('список фамилий не пуст', () => {
      const surnames = getSurnames();
      expect(surnames.length).toBeGreaterThan(0);
    });

    test('список классов не пуст', () => {
      const classes = getClasses();
      expect(classes.length).toBeGreaterThan(0);
    });

    test('список рас не пуст', () => {
      const races = getRaces();
      expect(races.length).toBeGreaterThan(0);
    });

    test('список событий не пуст', () => {
      const events = getEvents();
      expect(events.length).toBeGreaterThan(0);
    });
  });
});