/**
 * LocationGenerator.js - Компонент генератора локаций
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { generateLocation } from '../utils/generators';

export default function LocationGenerator() {
  const [location, setLocation] = useState(null);

  const generateNew = () => {
    setLocation(generateLocation());
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.generateButton} onPress={generateNew}>
        <Icon name="refresh-outline" size={20} color="#fff" />
        <Text style={styles.generateButtonText}>Сгенерировать локацию</Text>
      </TouchableOpacity>

      {location && (
        <View style={styles.resultContainer}>
          <Icon name="location-outline" size={32} color="#10b981" />
          <Text style={styles.locationText}>{location}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  generateButton: { backgroundColor: '#8b5cf6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 10, marginBottom: 20 },
  generateButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  resultContainer: { backgroundColor: '#111827', borderRadius: 12, padding: 20, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 12 },
  locationText: { fontSize: 18, fontWeight: '600', color: '#f3f4f6', textAlign: 'center', flex: 1 },
});