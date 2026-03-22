/**
 * SettingsScreen.js - Экран настроек приложения
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/storage';
import Toast from '../components/Toast';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    offlineMode: true,
    soundEnabled: true,
    darkMode: true,
    autoSave: true,
  });

  useEffect(() => { loadSettings(); }, []);

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (saved) setSettings(JSON.parse(saved));
    } catch (error) { console.error('Error loading settings:', error); }
  };

  const saveSettings = async (newSettings) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
      Toast.show('Настройки сохранены', 'success');
    } catch (error) { Alert.alert('Ошибка', 'Не удалось сохранить настройки'); }
  };

  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const clearAllData = () => {
    Alert.alert('Очистка данных', 'Удалить все истории, сессии и медиафайлы?', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить всё',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.multiRemove([STORAGE_KEYS.STORIES, STORAGE_KEYS.SESSIONS]);
          Toast.show('Все данные удалены', 'warning');
        }
      }
    ]);
  };

  const aboutApp = () => {
    Alert.alert(
      'О приложении',
      'Книга Мастеров\nВерсия 1.0.0\n\nПриложение-помощник для мастеров настольных ролевых игр.\n\nФункции:\n• Создание и хранение историй\n• Ведение игровых сессий\n• Мультимедиа (звук, изображения)\n• Генераторы событий и персонажей\n• Офлайн-режим',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Настройки</Text>
        <Text style={styles.subtitle}>Настройте приложение под себя</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Общие</Text>
        <View style={styles.settingItem}><View style={styles.settingInfo}><Icon name="wifi-outline" size={24} color="#8b5cf6" /><Text style={styles.settingLabel}>Офлайн-режим</Text></View><Switch value={settings.offlineMode} onValueChange={(v) => updateSetting('offlineMode', v)} trackColor={{ false: '#374151', true: '#8b5cf6' }} /></View>
        <View style={styles.settingItem}><View style={styles.settingInfo}><Icon name="volume-high-outline" size={24} color="#8b5cf6" /><Text style={styles.settingLabel}>Звуковые эффекты</Text></View><Switch value={settings.soundEnabled} onValueChange={(v) => updateSetting('soundEnabled', v)} trackColor={{ false: '#374151', true: '#8b5cf6' }} /></View>
        <View style={styles.settingItem}><View style={styles.settingInfo}><Icon name="moon-outline" size={24} color="#8b5cf6" /><Text style={styles.settingLabel}>Тёмная тема</Text></View><Switch value={settings.darkMode} onValueChange={(v) => updateSetting('darkMode', v)} trackColor={{ false: '#374151', true: '#8b5cf6' }} /></View>
        <View style={styles.settingItem}><View style={styles.settingInfo}><Icon name="save-outline" size={24} color="#8b5cf6" /><Text style={styles.settingLabel}>Автосохранение</Text></View><Switch value={settings.autoSave} onValueChange={(v) => updateSetting('autoSave', v)} trackColor={{ false: '#374151', true: '#8b5cf6' }} /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Данные</Text>
        <TouchableOpacity style={styles.actionButton} onPress={clearAllData}><Icon name="trash-outline" size={24} color="#ef4444" /><Text style={[styles.actionButtonText, { color: '#ef4444' }]}>Очистить все данные</Text></TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>О приложении</Text>
        <TouchableOpacity style={styles.actionButton} onPress={aboutApp}><Icon name="information-circle-outline" size={24} color="#8b5cf6" /><Text style={styles.actionButtonText}>О программе</Text></TouchableOpacity>
        <View style={styles.versionInfo}><Text style={styles.versionText}>Версия 1.0.0</Text><Text style={styles.copyrightText}>© 2025 Книга Мастеров</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  header: { padding: 20, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#f3f4f6' },
  subtitle: { fontSize: 14, color: '#9ca3af', marginTop: 5 },
  section: { margin: 20, marginTop: 0, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#f3f4f6', marginBottom: 16 },
  settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1f2937', padding: 16, borderRadius: 12, marginBottom: 12 },
  settingInfo: { flexDirection: 'row', alignItems: 'center' },
  settingLabel: { color: '#f3f4f6', fontSize: 16, marginLeft: 12 },
  actionButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1f2937', padding: 16, borderRadius: 12, marginBottom: 12 },
  actionButtonText: { color: '#f3f4f6', fontSize: 16, marginLeft: 12 },
  versionInfo: { alignItems: 'center', marginTop: 16 },
  versionText: { color: '#6b7280', fontSize: 14 },
  copyrightText: { color: '#4b5563', fontSize: 12, marginTop: 4 },
});