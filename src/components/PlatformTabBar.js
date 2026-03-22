/**
 * PlatformTabBar.js - Компонент нижней навигации с адаптацией под платформу
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getBottomBarHeight, hasNotch } from '../utils/platformUtils';

export default function PlatformTabBar({ state, descriptors, navigation }) {
  const tabBarStyles = Platform.select({ ios: styles.iosTabBar, android: styles.androidTabBar, default: styles.androidTabBar });

  const getIconName = (routeName, focused) => {
    const icons = {
      Главная: focused ? 'home' : 'home-outline',
      Истории: focused ? 'book' : 'book-outline',
      Сессии: focused ? 'game-controller' : 'game-controller-outline',
      Медиа: focused ? 'musical-notes' : 'musical-notes-outline',
      Генераторы: focused ? 'dice' : 'dice-outline',
      Настройки: focused ? 'settings' : 'settings-outline',
    };
    return icons[routeName] || 'apps-outline';
  };

  return (
    <SafeAreaView style={[styles.container, tabBarStyles]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        const iconName = getIconName(route.name, isFocused);
        return (
          <TouchableOpacity key={index} onPress={onPress} style={styles.tabItem} activeOpacity={0.7}>
            <Icon name={iconName} size={24} color={isFocused ? '#8b5cf6' : '#6b7280'} />
            <Text style={[styles.tabLabel, { color: isFocused ? '#8b5cf6' : '#6b7280' }, Platform.OS === 'ios' && styles.iosLabel]}>{route.name}</Text>
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#1f2937', borderTopColor: '#374151', borderTopWidth: 1 },
  iosTabBar: { paddingBottom: hasNotch() ? 20 : 10, height: hasNotch() ? 84 : 70 },
  androidTabBar: { paddingBottom: 8, height: 60 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11, marginTop: 4 },
  iosLabel: { fontSize: 10, fontWeight: '500' },
});