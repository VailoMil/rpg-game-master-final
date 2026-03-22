import React, { useEffect } from 'react';
import { Platform, View } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';

export default function FullscreenManager({ children }) {
  useEffect(() => {
    if (Platform.OS === 'android') {
      // Скрываем навигационную панель
      NavigationBar.setVisibilityAsync('hidden');
      NavigationBar.setBehaviorAsync('overlay-swipe');
      
      // Устанавливаем цвет панели
      NavigationBar.setBackgroundColorAsync('#111827');
      NavigationBar.setButtonStyleAsync('light');
      
      // Слушаем изменения видимости
      const subscription = NavigationBar.addVisibilityListener(({ visibility }) => {
        if (visibility === 'visible') {
          // Если панель появилась, снова скрываем через 2 секунды
          setTimeout(() => {
            NavigationBar.setVisibilityAsync('hidden');
          }, 2000);
        }
      });
      
      return () => {
        subscription.remove();
      };
    }
  }, []);

  return <View style={{ flex: 1 }}>{children}</View>;
}