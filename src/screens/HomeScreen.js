/**
 * HomeScreen.js - Главный экран приложения
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getStories, getSessions } from '../utils/storage';
import { rollDice } from '../utils/generators';

export default function HomeScreen({ navigation }) {
  const [storyCount, setStoryCount] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);
  const [lastRoll, setLastRoll] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const stories = await getStories();
    const sessions = await getSessions();
    setStoryCount(stories.length);
    setSessionCount(sessions.length);
  };

  const quickRoll = () => {
    const result = rollDice(20);
    setLastRoll(result);
    Alert.alert('Бросок d20', `Результат: ${result.total}`);
  };

  const features = [
    { title: 'Истории', icon: 'book', color: '#8b5cf6', screen: 'Истории', description: 'Создавай и храни свои истории' },
    { title: 'Сессии', icon: 'game-controller', color: '#10b981', screen: 'Сессии', description: 'Веди игровые сессии' },
    { title: 'Медиа', icon: 'musical-notes', color: '#f59e0b', screen: 'Медиа', description: 'Музыка и изображения' },
    { title: 'Генераторы', icon: 'dice', color: '#ef4444', screen: 'Генераторы', description: 'Генерируй события и персонажей' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Книга Мастеров</Text>
        <Text style={styles.subtitle}>Твой помощник в мире RPG</Text>
      </View>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="book-outline" size={32} color="#8b5cf6" />
          <Text style={styles.statNumber}>{storyCount}</Text>
          <Text style={styles.statLabel}>Историй</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="game-controller-outline" size={32} color="#10b981" />
          <Text style={styles.statNumber}>{sessionCount}</Text>
          <Text style={styles.statLabel}>Сессий</Text>
        </View>
      </View>
      <View style={styles.quickRollContainer}>
        <Text style={styles.sectionTitle}>Быстрый бросок</Text>
        <TouchableOpacity style={styles.rollButton} onPress={quickRoll}>
          <Icon name="dice-outline" size={24} color="#fff" />
          <Text style={styles.rollButtonText}>Бросить d20</Text>
        </TouchableOpacity>
        {lastRoll && <View style={styles.lastRollContainer}><Text style={styles.lastRollText}>Последний бросок: {lastRoll.total}</Text></View>}
      </View>
      <Text style={styles.sectionTitle}>Возможности</Text>
      <View style={styles.featuresGrid}>
        {features.map((feature, index) => (
          <TouchableOpacity key={index} style={[styles.featureCard, { borderTopColor: feature.color }]} onPress={() => navigation.navigate(feature.screen)}>
            <Icon name={feature.icon} size={32} color={feature.color} />
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.tipContainer}>
        <Icon name="bulb-outline" size={24} color="#f59e0b" />
        <Text style={styles.tipText}>Совет: Используй генераторы для создания неожиданных поворотов сюжета!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  header: { padding: 20, paddingTop: 40, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#f3f4f6' },
  subtitle: { fontSize: 14, color: '#9ca3af', marginTop: 5 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20, marginBottom: 20 },
  statCard: { backgroundColor: '#1f2937', borderRadius: 12, padding: 15, alignItems: 'center', flex: 0.45 },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: '#f3f4f6', marginTop: 10 },
  statLabel: { fontSize: 12, color: '#9ca3af', marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#f3f4f6', marginHorizontal: 20, marginTop: 20, marginBottom: 15 },
  quickRollContainer: { backgroundColor: '#1f2937', marginHorizontal: 20, borderRadius: 12, padding: 15, alignItems: 'center' },
  rollButton: { backgroundColor: '#8b5cf6', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, marginTop: 10 },
  rollButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  lastRollContainer: { marginTop: 10 },
  lastRollText: { color: '#10b981', fontSize: 14 },
  featuresGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20 },
  featureCard: { backgroundColor: '#1f2937', borderRadius: 12, padding: 15, width: '48%', marginBottom: 15, borderTopWidth: 3 },
  featureTitle: { fontSize: 16, fontWeight: '600', color: '#f3f4f6', marginTop: 10 },
  featureDescription: { fontSize: 12, color: '#9ca3af', marginTop: 5 },
  tipContainer: { flexDirection: 'row', backgroundColor: '#1f2937', margin: 20, padding: 15, borderRadius: 12, alignItems: 'center' },
  tipText: { flex: 1, color: '#f3f4f6', marginLeft: 10, fontSize: 14 },
});