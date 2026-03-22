/**
 * useStorage.js - Хук для управления локальным хранилищем
 */

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export function useStorage(key, initialValue) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const jsonValue = await AsyncStorage.getItem(key);
      if (jsonValue !== null) {
        setData(JSON.parse(jsonValue));
      } else {
        setData(initialValue);
      }
      setError(null);
    } catch (e) {
      setError(e);
      console.error('Error loading data:', e);
      setData(initialValue);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  const saveData = useCallback(async (newData) => {
    try {
      setLoading(true);
      const jsonValue = JSON.stringify(newData);
      await AsyncStorage.setItem(key, jsonValue);
      setData(newData);
      setError(null);
      return true;
    } catch (e) {
      setError(e);
      console.error('Error saving data:', e);
      Alert.alert('Ошибка', 'Не удалось сохранить данные');
      return false;
    } finally {
      setLoading(false);
    }
  }, [key]);

  const deleteData = useCallback(async () => {
    try {
      setLoading(true);
      await AsyncStorage.removeItem(key);
      setData(initialValue);
      setError(null);
      return true;
    } catch (e) {
      setError(e);
      console.error('Error deleting data:', e);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, saveData, deleteData, reloadData: loadData };
}