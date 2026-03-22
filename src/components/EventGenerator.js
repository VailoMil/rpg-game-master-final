/**
 * EventGenerator.js - Компонент генератора событий
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { generateEvent } from '../utils/generators';

export default function EventGenerator() {
  const [event, setEvent] = useState(null);

  const generateNew = () => setEvent(generateEvent());

  const getEventTypeColor = (type) => {
    const colors = { encounter: '#ef4444', combat: '#dc2626', discovery: '#10b981', weather: '#3b82f6', supernatural: '#8b5cf6', quest: '#f59e0b', curse: '#6b21a5', magical: '#ec489a', normal: '#6b7280' };
    return colors[type] || '#6b7280';
  };

  const getEventTypeText = (type) => {
    const texts = { encounter: 'Встреча', combat: 'Бой', discovery: 'Открытие', weather: 'Погода', supernatural: 'Сверхъестественное', quest: 'Квест', curse: 'Проклятие', magical: 'Магия', normal: 'Обычное' };
    return texts[type] || 'Событие';
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.generateButton} onPress={generateNew}>
        <Icon name="refresh-outline" size={20} color="#fff" />
        <Text style={styles.generateButtonText}>Сгенерировать событие</Text>
      </TouchableOpacity>

      {event && (
        <View style={styles.resultContainer}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.description}>{event.description}</Text>
          <View style={[styles.typeBadge, { backgroundColor: `${getEventTypeColor(event.type)}20` }]}>
            <Text style={[styles.typeText, { color: getEventTypeColor(event.type) }]}>{getEventTypeText(event.type)}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  generateButton: { backgroundColor: '#8b5cf6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 10, marginBottom: 20 },
  generateButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  resultContainer: { backgroundColor: '#111827', borderRadius: 12, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 8 },
  description: { fontSize: 14, color: '#9ca3af', marginBottom: 12, lineHeight: 20 },
  typeBadge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  typeText: { fontSize: 12, fontWeight: '600' },
});