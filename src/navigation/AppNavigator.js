/**
 * AppNavigator.js
 * Конфигурация навигации приложения "Книга Мастеров"
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import StoriesScreen from '../screens/StoriesScreen';
import StoryDetailScreen from '../screens/StoryDetailScreen';
import StoryEditScreen from '../screens/StoryEditScreen';
import SessionScreen from '../screens/SessionScreen';
import ActiveSessionScreen from '../screens/ActiveSessionScreen';
import MediaScreen from '../screens/MediaScreen';
import GeneratorsScreen from '../screens/GeneratorsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const StoriesStack = createStackNavigator();
const SessionsStack = createStackNavigator();

// Стековая навигация для историй
function StoriesStackNavigator() {
  return (
    <StoriesStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1f2937' },
        headerTitleStyle: { color: '#f3f4f6', fontWeight: 'bold' },
        headerTintColor: '#f3f4f6',
        headerBackTitle: 'Назад',
      }}
    >
      <StoriesStack.Screen name="StoriesList" component={StoriesScreen} options={{ title: 'Мои истории' }} />
      <StoriesStack.Screen name="StoryDetail" component={StoryDetailScreen} options={{ title: 'Просмотр истории' }} />
      <StoriesStack.Screen name="StoryEdit" component={StoryEditScreen} options={{ title: 'Редактирование' }} />
    </StoriesStack.Navigator>
  );
}

// Стековая навигация для сессий
function SessionsStackNavigator() {
  return (
    <SessionsStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1f2937' },
        headerTitleStyle: { color: '#f3f4f6', fontWeight: 'bold' },
        headerTintColor: '#f3f4f6',
        headerBackTitle: 'Назад',
      }}
    >
      <SessionsStack.Screen name="SessionsList" component={SessionScreen} options={{ title: 'Игровые сессии' }} />
      <SessionsStack.Screen name="ActiveSession" component={ActiveSessionScreen} options={{ title: 'Активная сессия' }} />
    </SessionsStack.Navigator>
  );
}

// Основной навигатор
export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Главная': iconName = focused ? 'home' : 'home-outline'; break;
            case 'Истории': iconName = focused ? 'book' : 'book-outline'; break;
            case 'Сессии': iconName = focused ? 'game-controller' : 'game-controller-outline'; break;
            case 'Медиа': iconName = focused ? 'musical-notes' : 'musical-notes-outline'; break;
            case 'Генераторы': iconName = focused ? 'dice' : 'dice-outline'; break;
            case 'Настройки': iconName = focused ? 'settings' : 'settings-outline'; break;
            default: iconName = 'apps-outline';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#8b5cf6',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#1f2937',
          borderTopColor: '#374151',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
        headerStyle: { backgroundColor: '#1f2937', elevation: 0, borderBottomWidth: 1, borderBottomColor: '#374151' },
        headerTitleStyle: { color: '#f3f4f6', fontSize: 18, fontWeight: 'bold' },
        headerTintColor: '#f3f4f6',
      })}
    >
      <Tab.Screen name="Главная" component={HomeScreen} />
      <Tab.Screen name="Истории" component={StoriesStackNavigator} options={{ headerShown: false }} />
      <Tab.Screen name="Сессии" component={SessionsStackNavigator} options={{ headerShown: false }} />
      <Tab.Screen name="Медиа" component={MediaScreen} />
      <Tab.Screen name="Генераторы" component={GeneratorsScreen} />
      <Tab.Screen name="Настройки" component={SettingsScreen} />
    </Tab.Navigator>
  );
}