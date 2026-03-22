/**
 * StoryCard.js - Карточка истории
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AnimatedCard from './AnimatedCard';

export default function StoryCard({ story, onPress, onEdit, onDelete }) {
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

  return (
    <AnimatedCard onPress={() => onPress(story)}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="book-outline" size={24} color="#8b5cf6" />
          <Text style={styles.title} numberOfLines={1}>{story.title}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(story)} style={styles.actionButton}>
            <Icon name="pencil-outline" size={18} color="#f59e0b" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(story)} style={styles.actionButton}>
            <Icon name="trash-outline" size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
      {story.description && <Text style={styles.description} numberOfLines={2}>{story.description}</Text>}
      <View style={styles.footer}>
        <View style={styles.dateContainer}>
          <Icon name="time-outline" size={12} color="#6b7280" />
          <Text style={styles.date}>{formatDate(story.updatedAt)}</Text>
        </View>
        <View style={styles.badge}><Text style={styles.badgeText}>История</Text></View>
      </View>
    </AnimatedCard>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  titleContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#f3f4f6', marginLeft: 12, flex: 1 },
  actions: { flexDirection: 'row' },
  actionButton: { marginLeft: 12, padding: 4 },
  description: { fontSize: 14, color: '#9ca3af', marginBottom: 12, lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateContainer: { flexDirection: 'row', alignItems: 'center' },
  date: { fontSize: 11, color: '#6b7280', marginLeft: 4 },
  badge: { backgroundColor: '#8b5cf620', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 10, color: '#8b5cf6' },
});