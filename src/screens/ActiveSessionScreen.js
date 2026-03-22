/**
 * ActiveSessionScreen.js - Экран активной игровой сессии
 */

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, AppState } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getSessions, saveSession } from '../utils/storage';
import { rollDice } from '../utils/generators';
import Toast from '../components/Toast';

export default function ActiveSessionScreen({ route, navigation }) {
  const { sessionId } = route.params;
  const [session, setSession] = useState(null);
  const [diceLog, setDiceLog] = useState([]);
  const [notes, setNotes] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const notesTimer = useRef(null);
  const [autoSaveStatus, setAutoSaveStatus] = useState('');

  useEffect(() => {
    loadSession();
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
      if (notesTimer.current) clearTimeout(notesTimer.current);
      saveSessionData();
    };
  }, []);

  const loadSession = async () => {
    const sessions = await getSessions();
    const found = sessions.find(s => s.id === sessionId);
    if (found) {
      setSession(found);
      setDiceLog(found.diceLog || []);
      setNotes(found.notes || '');
    } else {
      Alert.alert('Ошибка', 'Сессия не найдена');
      navigation.goBack();
    }
  };

  const saveSessionData = async () => {
    if (!session) return;
    const updatedSession = { ...session, notes, diceLog, updatedAt: new Date().toISOString() };
    const sessions = await getSessions();
    const updated = sessions.map(s => s.id === sessionId ? updatedSession : s);
    await saveSession(updated);
  };

  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === 'background') {
      saveSessionData();
      setAutoSaveStatus('Автосохранение...');
      setTimeout(() => setAutoSaveStatus(''), 2000);
    }
  };

  const handleNotesChange = (text) => {
    setNotes(text);
    if (notesTimer.current) clearTimeout(notesTimer.current);
    notesTimer.current = setTimeout(() => {
      saveSessionData();
      Toast.show('Заметки сохранены', 'success');
    }, 2000);
  };

  const roll = (sides) => {
    const result = rollDice(sides);
    const newLog = [{ id: Date.now(), sides, result: result.total, results: result.results, timestamp: new Date().toISOString() }, ...diceLog].slice(0, 50);
    setDiceLog(newLog);
    saveSessionData();
    Alert.alert('Результат броска', `d${sides}: ${result.total}\n(${result.results.join(', ')})`);
    Toast.show(`Выпало ${result.total} на d${sides}`, 'info');
  };

  const clearLog = () => {
    Alert.alert('Очистить историю', 'Все броски будут удалены', [
      { text: 'Отмена' },
      { text: 'Очистить', onPress: () => { setDiceLog([]); saveSessionData(); Toast.show('История очищена', 'warning'); } }
    ]);
  };

  const diceOptions = [4, 6, 8, 10, 12, 20, 100];

  if (!session) return <View style={styles.loading}><Text style={styles.loadingText}>Загрузка...</Text></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#f3f4f6" />
        </TouchableOpacity>
        <Text style={styles.title}>{session.name}</Text>
        {autoSaveStatus ? <Text style={styles.autoSave}>{autoSaveStatus}</Text> : null}
      </View>
      <ScrollView style={styles.content}>
        <View style={styles.diceSection}>
          <Text style={styles.sectionTitle}>Броски кубиков</Text>
          <View style={styles.diceGrid}>
            {diceOptions.map(sides => (
              <TouchableOpacity key={sides} style={styles.diceButton} onPress={() => roll(sides)}>
                <Text style={styles.diceButtonText}>d{sides}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.notesSection}>
          <View style={styles.notesHeader}>
            <Text style={styles.sectionTitle}>Заметки</Text>
            <TouchableOpacity onPress={() => setIsEditingNotes(!isEditingNotes)}>
              <Icon name={isEditingNotes ? "eye-outline" : "pencil-outline"} size={20} color="#8b5cf6" />
            </TouchableOpacity>
          </View>
          {isEditingNotes ? (
            <TextInput style={styles.notesInput} multiline value={notes} onChangeText={handleNotesChange} placeholder="Введите заметки..." placeholderTextColor="#6b7280" />
          ) : (
            <View style={styles.notesView}>
              <Text style={styles.notesText}>{notes || 'Нет заметок. Нажмите карандаш для редактирования.'}</Text>
            </View>
          )}
        </View>
        {diceLog.length > 0 && (
          <View style={styles.logSection}>
            <View style={styles.logHeader}>
              <Text style={styles.sectionTitle}>История бросков</Text>
              <TouchableOpacity onPress={clearLog}>
                <Icon name="trash-outline" size={18} color="#ef4444" />
              </TouchableOpacity>
            </View>
            {diceLog.slice(0, 20).map(log => (
              <View key={log.id} style={styles.logEntry}>
                <Text style={styles.logRoll}>{new Date(log.timestamp).toLocaleTimeString()} d{log.sides}</Text>
                <Text style={styles.logResult}>{log.result}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111827' },
  loadingText: { color: '#9ca3af' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#1f2937', borderBottomWidth: 1, borderBottomColor: '#374151' },
  backButton: { padding: 8, marginRight: 8 },
  title: { flex: 1, fontSize: 18, fontWeight: 'bold', color: '#f3f4f6' },
  autoSave: { fontSize: 10, color: '#10b981' },
  content: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#f3f4f6', marginBottom: 12 },
  diceSection: { marginBottom: 24 },
  diceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  diceButton: { backgroundColor: '#374151', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 8, minWidth: 60, alignItems: 'center' },
  diceButtonText: { color: '#f3f4f6', fontSize: 14, fontWeight: '600' },
  notesSection: { marginBottom: 24 },
  notesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  notesInput: { backgroundColor: '#1f2937', borderRadius: 8, padding: 12, color: '#f3f4f6', minHeight: 100, textAlignVertical: 'top' },
  notesView: { backgroundColor: '#1f2937', borderRadius: 8, padding: 12, minHeight: 100 },
  notesText: { color: '#f3f4f6', fontSize: 14, lineHeight: 20 },
  logSection: { marginBottom: 40 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  logEntry: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1f2937', padding: 10, borderRadius: 8, marginBottom: 8 },
  logRoll: { color: '#9ca3af', fontSize: 12 },
  logResult: { color: '#10b981', fontSize: 14, fontWeight: '600' },
});