/**
 * CharacterGenerator.js - Компонент генератора персонажа
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { generateCharacter } from '../utils/generators';

export default function CharacterGenerator() {
  const [character, setCharacter] = useState(null);

  const generateNew = () => setCharacter(generateCharacter());

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.generateButton} onPress={generateNew}>
        <Icon name="refresh-outline" size={20} color="#fff" />
        <Text style={styles.generateButtonText}>Сгенерировать персонажа</Text>
      </TouchableOpacity>

      {character && (
        <View style={styles.resultContainer}>
          <Text style={styles.name}>{character.name}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}><Text style={styles.infoLabel}>Класс</Text><Text style={styles.infoValue}>{character.class}</Text></View>
            <View style={styles.infoItem}><Text style={styles.infoLabel}>Раса</Text><Text style={styles.infoValue}>{character.race}</Text></View>
            <View style={styles.infoItem}><Text style={styles.infoLabel}>Уровень</Text><Text style={styles.infoValue}>{character.level}</Text></View>
          </View>
          <Text style={styles.sectionTitle}>Характеристики</Text>
          <View style={styles.attributesGrid}>
            <View style={styles.attribute}><Text style={styles.attrLabel}>СИЛ</Text><Text style={styles.attrValue}>{character.strength}</Text></View>
            <View style={styles.attribute}><Text style={styles.attrLabel}>ЛОВ</Text><Text style={styles.attrValue}>{character.dexterity}</Text></View>
            <View style={styles.attribute}><Text style={styles.attrLabel}>ВЫН</Text><Text style={styles.attrValue}>{character.constitution}</Text></View>
            <View style={styles.attribute}><Text style={styles.attrLabel}>ИНТ</Text><Text style={styles.attrValue}>{character.intelligence}</Text></View>
            <View style={styles.attribute}><Text style={styles.attrLabel}>МУД</Text><Text style={styles.attrValue}>{character.wisdom}</Text></View>
            <View style={styles.attribute}><Text style={styles.attrLabel}>ХАР</Text><Text style={styles.attrValue}>{character.charisma}</Text></View>
          </View>
          <View style={styles.hpContainer}><Text style={styles.hpLabel}>Здоровье</Text><Text style={styles.hpValue}>{character.hp}</Text></View>
          <Text style={styles.trait}>«{character.trait}»</Text>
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
  name: { fontSize: 20, fontWeight: 'bold', color: '#f3f4f6', textAlign: 'center', marginBottom: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#374151' },
  infoItem: { alignItems: 'center' },
  infoLabel: { fontSize: 12, color: '#9ca3af' },
  infoValue: { fontSize: 16, fontWeight: '600', color: '#f3f4f6', marginTop: 4 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#f3f4f6', marginBottom: 12 },
  attributesGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 },
  attribute: { width: '33.33%', alignItems: 'center', marginBottom: 12 },
  attrLabel: { fontSize: 12, color: '#9ca3af' },
  attrValue: { fontSize: 18, fontWeight: 'bold', color: '#f3f4f6' },
  hpContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#374151', marginBottom: 12 },
  hpLabel: { fontSize: 14, color: '#9ca3af' },
  hpValue: { fontSize: 24, fontWeight: 'bold', color: '#10b981' },
  trait: { fontSize: 14, fontStyle: 'italic', color: '#8b5cf6', textAlign: 'center' },
});