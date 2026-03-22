/**
 * SessionScreen.js - Экран списка сессий
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert, RefreshControl } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getSessions, saveSession } from '../utils/storage';
import Toast from '../components/Toast';
import SwipeableItem from '../components/SwipeableItem';

export default function SessionScreen({ navigation }) {
  const [sessions, setSessions] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [sessionName, setSessionName] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { loadSessions(); }, []);

  const loadSessions = async () => {
    const loaded = await getSessions();
    setSessions(loaded);
  };

  const createSession = async () => {
    if (!sessionName.trim()) { Alert.alert('Ошибка', 'Введите название сессии'); return; }
    const newSession = {
      id: Date.now().toString(),
      name: sessionName.trim(),
      notes: '',
      diceLog: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveSession(newSession);
    await loadSessions();
    setModalVisible(false);
    setSessionName('');
    Toast.show('Сессия создана', 'success');
  };

  const deleteSession = async (session) => {
    const filtered = sessions.filter(s => s.id !== session.id);
    await saveSession(filtered);
    await loadSessions();
    Toast.show('Сессия удалена', 'error');
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  };

  const renderSession = ({ item }) => (
    <SwipeableItem onDelete={() => deleteSession(item)}>
      <TouchableOpacity style={styles.sessionCard} onPress={() => navigation.navigate('ActiveSession', { sessionId: item.id })}>
        <Icon name="game-controller-outline" size={24} color="#10b981" />
        <View style={styles.sessionInfo}>
          <Text style={styles.sessionName}>{item.name}</Text>
          <Text style={styles.sessionDate}>{new Date(item.createdAt).toLocaleDateString('ru-RU')}</Text>
        </View>
        <Icon name="chevron-forward" size={20} color="#6b7280" />
      </TouchableOpacity>
    </SwipeableItem>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.createButton} onPress={() => setModalVisible(true)}>
        <Icon name="add" size={24} color="#fff" />
        <Text style={styles.createButtonText}>Новая сессия</Text>
      </TouchableOpacity>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={renderSession}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10b981" />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="game-controller-outline" size={64} color="#4b5563" />
            <Text style={styles.emptyText}>Нет сессий</Text>
            <Text style={styles.emptySubtext}>Создайте новую игровую сессию</Text>
          </View>
        }
      />
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Новая сессия</Text>
            <TextInput style={styles.input} placeholder="Название сессии" placeholderTextColor="#6b7280" value={sessionName} onChangeText={setSessionName} />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}><Text style={styles.cancelButtonText}>Отмена</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.createModalButton]} onPress={createSession}><Text style={styles.createButtonText}>Создать</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  createButton: { backgroundColor: '#10b981', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 20, padding: 12, borderRadius: 10 },
  createButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  sessionCard: { backgroundColor: '#1f2937', borderRadius: 12, padding: 15, marginHorizontal: 20, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  sessionInfo: { flex: 1, marginLeft: 12 },
  sessionName: { fontSize: 16, fontWeight: '600', color: '#f3f4f6' },
  sessionDate: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingTop: 50 },
  emptyText: { fontSize: 18, color: '#6b7280', marginTop: 16 },
  emptySubtext: { fontSize: 14, color: '#4b5563', marginTop: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#1f2937', borderRadius: 16, padding: 20, width: '90%' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 16 },
  input: { backgroundColor: '#374151', borderRadius: 8, padding: 12, color: '#f3f4f6', marginBottom: 16 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  modalButton: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
  cancelButton: { backgroundColor: '#374151' },
  createModalButton: { backgroundColor: '#10b981' },
  cancelButtonText: { color: '#f3f4f6' },
});