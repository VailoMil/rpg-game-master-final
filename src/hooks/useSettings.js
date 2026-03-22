/**
 * useSettings.js - Хук для управления настройками приложения
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/storage';
import { config } from '../constants/config';

const DEFAULT_SETTINGS = config.defaultSettings;

export function useSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (jsonValue !== null) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(jsonValue) });
      } else {
        setSettings(DEFAULT_SETTINGS);
      }
      setError(null);
    } catch (e) {
      setError(e);
      console.error('Error loading settings:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveSettings = useCallback(async (newSettings) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updatedSettings));
      setSettings(updatedSettings);
      setError(null);
      return true;
    } catch (e) {
      setError(e);
      console.error('Error saving settings:', e);
      return false;
    }
  }, [settings]);

  const updateSetting = useCallback(async (key, value) => {
    return await saveSettings({ [key]: value });
  }, [saveSettings]);

  const resetSettings = useCallback(async () => {
    return await saveSettings(DEFAULT_SETTINGS);
  }, [saveSettings]);

  const computedSettings = useMemo(() => ({
    isDarkTheme: settings.theme === 'dark',
    fontSizeValue: { small: 12, medium: 16, large: 20 }[settings.fontSize],
    shouldAutoSave: settings.autoSave && settings.offlineMode,
    isOffline: settings.offlineMode,
    hasSound: settings.soundEnabled,
  }), [settings]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  return {
    settings, loading, error, computedSettings,
    saveSettings, updateSetting, resetSettings, reloadSettings: loadSettings,
  };
}