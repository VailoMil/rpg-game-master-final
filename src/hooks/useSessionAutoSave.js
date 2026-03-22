/**
 * useSessionAutoSave.js - Хук для автоматического сохранения сессии
 */

import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

export function useSessionAutoSave(sessionData, saveSession, saveInterval = 30000) {
  const autoSaveTimer = useRef(null);
  const lastSavedData = useRef(null);

  const performSave = async () => {
    if (sessionData && JSON.stringify(sessionData) !== JSON.stringify(lastSavedData.current)) {
      await saveSession(sessionData);
      lastSavedData.current = sessionData;
    }
  };

  useEffect(() => {
    if (sessionData) {
      autoSaveTimer.current = setInterval(performSave, saveInterval);
    }
    return () => { if (autoSaveTimer.current) clearInterval(autoSaveTimer.current); };
  }, [sessionData, saveInterval]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', async (nextAppState) => {
      if (nextAppState === 'background') await performSave();
    });
    return () => subscription.remove();
  }, [sessionData]);

  useEffect(() => {
    return () => { if (sessionData) performSave(); };
  }, []);

  return { performSave };
}