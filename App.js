/**
 * App.js - Точка входа в приложение
 * Инициализирует навигацию и системные настройки
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

// Настройка глубоких ссылок
const prefix = Linking.createURL('/');
const linking = {
  prefixes: [prefix, 'rpgmaster://', 'https://rpgmaster.app'],
  config: {
    screens: {
      Главная: '',
      Истории: 'stories',
      StoryDetail: 'story/:id',
      Сессии: 'sessions',
      SessionDetail: 'session/:id',
      Медиа: 'media',
      Генераторы: 'generators',
      Настройки: 'settings',
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer linking={linking}>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}