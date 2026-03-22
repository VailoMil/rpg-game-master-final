import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getStories,
  saveStory,
  deleteStory,
  getSessions,
  saveSession,
  STORAGE_KEYS,
} from '../../../src/utils/storage';

jest.mock('@react-native-async-storage/async-storage');

describe('Модуль хранилища', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Работа с историями', () => {
    const mockStory = {
      id: '1',
      title: 'Тестовая история',
      content: 'Содержимое истории',
      description: 'Описание',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    };

    test('сохранение новой истории', async () => {
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify([]));
      AsyncStorage.setItem.mockResolvedValueOnce();

      const result = await saveStory(mockStory);
      
      expect(result).toEqual(mockStory);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STORIES,
        JSON.stringify([mockStory])
      );
    });

    test('получение списка историй', async () => {
      const mockStories = [mockStory];
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(mockStories));

      const stories = await getStories();
      
      expect(stories).toEqual(mockStories);
      expect(stories.length).toBe(1);
    });

    test('обновление существующей истории', async () => {
      const existingStories = [mockStory];
      const updatedStory = { ...mockStory, title: 'Обновленная история' };
      
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingStories));
      AsyncStorage.setItem.mockResolvedValueOnce();

      const result = await saveStory(updatedStory);
      
      expect(result.title).toBe('Обновленная история');
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STORIES,
        JSON.stringify([updatedStory])
      );
    });

    test('удаление истории', async () => {
      const existingStories = [mockStory];
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingStories));
      AsyncStorage.setItem.mockResolvedValueOnce();

      await deleteStory('1');
      
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.STORIES,
        JSON.stringify([])
      );
    });

    test('обработка ошибки при отсутствии данных', async () => {
      AsyncStorage.getItem.mockResolvedValueOnce(null);
      
      const stories = await getStories();
      
      expect(stories).toEqual([]);
    });

    test('обработка ошибки при сохранении', async () => {
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify([]));
      AsyncStorage.setItem.mockRejectedValueOnce(new Error('Storage error'));

      const result = await saveStory(mockStory);
      
      expect(result).toEqual(mockStory);
    });
  });

  describe('Работа с сессиями', () => {
    const mockSession = {
      id: '1',
      name: 'Тестовая сессия',
      notes: 'Заметки',
      diceLog: [],
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    };

    test('сохранение новой сессии', async () => {
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify([]));
      AsyncStorage.setItem.mockResolvedValueOnce();

      const result = await saveSession(mockSession);
      
      expect(result).toEqual(mockSession);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.SESSIONS,
        JSON.stringify([mockSession])
      );
    });

    test('получение списка сессий', async () => {
      const mockSessions = [mockSession];
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(mockSessions));

      const sessions = await getSessions();
      
      expect(sessions).toEqual(mockSessions);
      expect(sessions.length).toBe(1);
    });

    test('обновление существующей сессии', async () => {
      const existingSessions = [mockSession];
      const updatedSession = { ...mockSession, notes: 'Обновленные заметки' };
      
      AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(existingSessions));
      AsyncStorage.setItem.mockResolvedValueOnce();

      const result = await saveSession(updatedSession);
      
      expect(result.notes).toBe('Обновленные заметки');
    });
  });
});