/**
 * useAudio.js
 * Кастомный хук для управления аудио ресурсами
 * Обеспечивает воспроизведение, остановку, паузу, возобновление и управление звуками
 * 
 * Используемые хуки:
 * - useState: для хранения состояния звука, флага воспроизведения, позиции
 * - useEffect: для очистки ресурсов при размонтировании
 * - useCallback: для мемоизации функций управления
 * - useRef: для хранения ссылки на звуковой объект без вызова перерендера
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Audio } from 'expo-av';
import { Alert, Platform } from 'react-native';

/**
 * useAudio - хук для управления аудио
 * @returns {Object} объект с функциями управления аудио
 */
export function useAudio() {
  // ========== СОСТОЯНИЯ ==========
  
  // Ссылка на текущий звуковой объект (не вызывает перерендер)
  const soundRef = useRef(null);
  
  // Ссылка на интервал обновления позиции
  const intervalRef = useRef(null);
  
  // Флаг воспроизведения
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Информация о текущем треке
  const [currentTrack, setCurrentTrack] = useState(null);
  
  // Статус загрузки
  const [isLoading, setIsLoading] = useState(false);
  
  // Текущая позиция воспроизведения (в секундах)
  const [position, setPosition] = useState(0);
  
  // Общая длительность трека (в секундах)
  const [duration, setDuration] = useState(0);
  
  // Громкость (0-1)
  const [volume, setVolumeState] = useState(1);
  
  // ========== ОЧИСТКА РЕСУРСОВ ==========
  
  /**
   * useEffect - очистка ресурсов при размонтировании компонента
   * Возвращаемая функция выполняется при уничтожении компонента
   */
  useEffect(() => {
    return () => {
      // Очистка интервала обновления позиции
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      // Выгрузка звука из памяти
      if (soundRef.current) {
        soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    };
  }, []);

  // ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
  
  /**
   * Обновление позиции воспроизведения
   * Получает текущий статус звука и обновляет позицию и длительность
   */
  const updatePosition = useCallback(async () => {
    if (soundRef.current && isPlaying) {
      try {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded) {
          setPosition(status.positionMillis / 1000);
          setDuration(status.durationMillis / 1000);
        }
      } catch (error) {
        console.error('Error getting position:', error);
      }
    }
  }, [isPlaying]);

  /**
   * Запуск интервала обновления позиции
   * Интервал обновляется каждую секунду
   */
  const startPositionInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(updatePosition, 1000);
  }, [updatePosition]);

  /**
   * Остановка интервала обновления позиции
   */
  const stopPositionInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // ========== ОСНОВНЫЕ ФУНКЦИИ УПРАВЛЕНИЯ ==========
  
  /**
   * Остановка воспроизведения
   * Останавливает звук, выгружает из памяти, сбрасывает состояние
   */
  const stopSound = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
        setIsPlaying(false);
        setCurrentTrack(null);
        setPosition(0);
        setDuration(0);
        stopPositionInterval();
      }
    } catch (error) {
      console.error('Error stopping sound:', error);
    }
  }, [stopPositionInterval]);

  /**
   * Воспроизведение звука
   * @param {string} soundUri - URI звукового файла
   * @param {object} trackInfo - информация о треке (id, name и т.д.)
   */
  const playSound = useCallback(async (soundUri, trackInfo = null) => {
    try {
      // Остановка текущего звука, если он играет
      if (soundRef.current) {
        await stopSound();
      }

      setIsLoading(true);
      
      // Настройка аудио режима в зависимости от платформы
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
        ...(Platform.OS === 'ios' && { 
          interruptionModeIOS: 1 
        }),
        ...(Platform.OS === 'android' && { 
          shouldPlayInBackground: true 
        }),
      });

      // Создание нового аудио объекта
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: soundUri },
        { 
          shouldPlay: true,
          volume: volume,
          isLooping: false,
        }
      );

      // Сохранение ссылок
      soundRef.current = newSound;
      setCurrentTrack(trackInfo);
      setIsPlaying(true);
      
      // Запуск интервала обновления позиции
      startPositionInterval();

      // Обработчик завершения воспроизведения
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          stopSound();
        }
      });
      
    } catch (error) {
      console.error('Error playing sound:', error);
      Alert.alert('Ошибка', 'Не удалось воспроизвести звук');
    } finally {
      setIsLoading(false);
    }
  }, [stopSound, startPositionInterval, volume]);

  /**
   * Пауза воспроизведения
   */
  const pauseSound = useCallback(async () => {
    try {
      if (soundRef.current && isPlaying) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
        stopPositionInterval();
      }
    } catch (error) {
      console.error('Error pausing sound:', error);
    }
  }, [isPlaying, stopPositionInterval]);

  /**
   * Возобновление воспроизведения
   */
  const resumeSound = useCallback(async () => {
    try {
      if (soundRef.current && !isPlaying) {
        await soundRef.current.playAsync();
        setIsPlaying(true);
        startPositionInterval();
      }
    } catch (error) {
      console.error('Error resuming sound:', error);
    }
  }, [isPlaying, startPositionInterval]);

  /**
   * Перемотка на указанную позицию
   * @param {number} seconds - позиция в секундах
   */
  const seekTo = useCallback(async (seconds) => {
    try {
      if (soundRef.current) {
        const positionMillis = Math.max(0, Math.min(seconds * 1000, duration * 1000));
        await soundRef.current.setPositionAsync(positionMillis);
        setPosition(seconds);
      }
    } catch (error) {
      console.error('Error seeking:', error);
    }
  }, [duration]);

  /**
   * Изменение громкости
   * @param {number} newVolume - уровень громкости (0-1)
   */
  const setVolume = useCallback(async (newVolume) => {
    try {
      const clampedVolume = Math.max(0, Math.min(1, newVolume));
      setVolumeState(clampedVolume);
      if (soundRef.current) {
        await soundRef.current.setVolumeAsync(clampedVolume);
      }
    } catch (error) {
      console.error('Error setting volume:', error);
    }
  }, []);

  /**
   * Проверка, играет ли звук в данный момент
   * @returns {boolean}
   */
  const isSoundPlaying = useCallback(() => {
    return isPlaying;
  }, [isPlaying]);

  /**
   * Получение текущего трека
   * @returns {object|null}
   */
  const getCurrentTrack = useCallback(() => {
    return currentTrack;
  }, [currentTrack]);

  /**
   * Получение прогресса воспроизведения (0-1)
   * @returns {number}
   */
  const getProgress = useCallback(() => {
    if (duration === 0) return 0;
    return position / duration;
  }, [position, duration]);

  return {
    // Основные функции
    playSound,      // Воспроизведение звука
    stopSound,      // Остановка
    pauseSound,     // Пауза
    resumeSound,    // Возобновление
    seekTo,         // Перемотка
    setVolume,      // Установка громкости
    
    // Состояния
    isPlaying,      // Флаг воспроизведения (boolean)
    isLoading,      // Флаг загрузки (boolean)
    currentTrack,   // Информация о текущем треке
    position,       // Текущая позиция (сек)
    duration,       // Длительность (сек)
    volume,         // Текущая громкость
    
    // Вспомогательные функции
    isSoundPlaying,
    getCurrentTrack,
    getProgress,
  };
}