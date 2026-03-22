/**
 * storage.js - Модуль для работы с локальным хранилищем
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  STORIES: 'rpg_stories',
  SESSIONS: 'rpg_sessions',
  SETTINGS: 'rpg_settings',
};

export const saveData = async (key, data) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (e) {
    console.error('Error saving data:', e);
    return false;
  }
};

export const loadData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error loading data:', e);
    return null;
  }
};

export const deleteData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('Error deleting data:', e);
    return false;
  }
};

export const getStories = async () => {
  return await loadData(STORAGE_KEYS.STORIES) || [];
};

export const saveStory = async (story) => {
  const stories = await getStories();
  const existingIndex = stories.findIndex(s => s.id === story.id);
  if (existingIndex >= 0) {
    stories[existingIndex] = story;
  } else {
    stories.push(story);
  }
  await saveData(STORAGE_KEYS.STORIES, stories);
  return story;
};

export const deleteStory = async (storyId) => {
  const stories = await getStories();
  const filtered = stories.filter(s => s.id !== storyId);
  await saveData(STORAGE_KEYS.STORIES, filtered);
};

export const getSessions = async () => {
  return await loadData(STORAGE_KEYS.SESSIONS) || [];
};

export const saveSession = async (session) => {
  const sessions = await getSessions();
  const existingIndex = sessions.findIndex(s => s.id === session.id);
  if (existingIndex >= 0) {
    sessions[existingIndex] = session;
  } else {
    sessions.push(session);
  }
  await saveData(STORAGE_KEYS.SESSIONS, sessions);
  return session;
};

export { STORAGE_KEYS };