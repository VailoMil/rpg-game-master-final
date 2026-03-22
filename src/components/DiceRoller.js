/**
 * DiceRoller.js - Компонент для броска кубиков
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { rollDice } from '../utils/generators';

export default function DiceRoller({ visible, onClose, onRoll }) {
  const [result, setResult] = useState(null);
  const diceTypes = [4, 6, 8, 10, 12, 20, 100];

  const handleRoll = (sides) => {
    const rollResult = rollDice(sides);
    setResult(rollResult);
    if (onRoll) onRoll(rollResult);
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Бросок кубика</Text>
            <TouchableOpacity onPress={onClose}><Icon name="close" size={24} color="#9ca3af" /></TouchableOpacity>
          </View>
          {result && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultText}>Результат: {result.total}</Text>
              {result.results.length > 1 && <Text style={styles.resultsDetails}>({result.results.join(' + ')})</Text>}
            </View>
          )}
          <View style={styles.diceGrid}>
            {diceTypes.map(sides => (
              <TouchableOpacity key={sides} style={styles.diceButton} onPress={() => handleRoll(sides)}>
                <Text style={styles.diceButtonText}>d{sides}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#1f2937', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, minHeight: 400 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#f3f4f6' },
  resultContainer: { alignItems: 'center', marginBottom: 20, padding: 16, backgroundColor: '#111827', borderRadius: 12 },
  resultText: { fontSize: 32, fontWeight: 'bold', color: '#10b981' },
  resultsDetails: { fontSize: 14, color: '#9ca3af', marginTop: 8 },
  diceGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  diceButton: { backgroundColor: '#374151', width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  diceButtonText: { fontSize: 18, fontWeight: 'bold', color: '#f3f4f6' },
});