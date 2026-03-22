/**
 * SessionCard.js - Карточка игровой сессии
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AnimatedCard from './AnimatedCard';

export default function SessionCard({ session, onPress, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Сегодня';
    if (days === 1) return 'Вчера';
    if (days < 7) return `${days} дня назад`;
    return date.toLocaleDateString('ru-RU');
  };

  const rollCount = session.diceLog?.length || 0;
  const noteCount = session.notes ? session.notes.split('\n').filter(l => l.trim()).length : 0;

  return (
    <AnimatedCard onPress={() => onPress(session)}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="game-controller-outline" size={24} color="#10b981" />
          <Text style={styles.title} numberOfLines={1}>{session.name}</Text>
        </View>
        <TouchableOpacity onPress={() => onDelete(session)} style={styles.deleteButton}>
          <Icon name="trash-outline" size={18} color="#ef4444" />
        </TouchableOpacity>
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}><Icon name="dice-outline" size={12} color="#6b7280" /><Text style={styles.statText}>{rollCount} бросков</Text></View>
        <View style={styles.stat}><Icon name="document-text-outline" size={12} color="#6b7280" /><Text style={styles.statText}>{noteCount} заметок</Text></View>
        <View style={styles.stat}><Icon name="time-outline" size={12} color="#6b7280" /><Text style={styles.statText}>{formatDate(session.updatedAt || session.createdAt)}</Text></View>
      </View>
    </AnimatedCard>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  titleContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#f3f4f6', marginLeft: 12, flex: 1 },
  deleteButton: { padding: 4 },
  stats: { flexDirection: 'row', gap: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontSize: 11, color: '#6b7280' },
});