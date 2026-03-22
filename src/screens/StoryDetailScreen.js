/**
 * StoryDetailScreen.js - Экран просмотра истории
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getStories, deleteStory } from '../utils/storage';
import Toast from '../components/Toast';
import ConfirmModal from '../components/ConfirmModal';

export default function StoryDetailScreen({ route, navigation }) {
  const { storyId } = route.params;
  const [story, setStory] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadStory();
  }, []);

  const loadStory = async () => {
    const stories = await getStories();
    const found = stories.find(s => s.id === storyId);
    setStory(found);
    if (!found) {
      Alert.alert('Ошибка', 'История не найдена');
      navigation.goBack();
    }
  };

  const handleDelete = async () => {
    await deleteStory(storyId);
    Toast.show('История удалена', 'error');
    navigation.reset({ index: 0, routes: [{ name: 'Истории' }] });
  };

  const handleEdit = () => {
    navigation.navigate('StoryEdit', { storyId });
  };

  if (!story) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Загрузка...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{story.title}</Text>
        {story.description ? <Text style={styles.description}>{story.description}</Text> : null}
        <View style={styles.dateContainer}>
          <Icon name="time-outline" size={14} color="#6b7280" />
          <Text style={styles.date}>Создано: {new Date(story.createdAt).toLocaleDateString('ru-RU')}</Text>
          <Text style={styles.date}>Обновлено: {new Date(story.updatedAt).toLocaleDateString('ru-RU')}</Text>
        </View>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.content}>{story.content || 'Нет содержимого'}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButton, styles.editButton]} onPress={handleEdit}>
          <Icon name="pencil-outline" size={20} color="#fff" />
          <Text style={styles.actionText}>Редактировать</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => setModalVisible(true)}>
          <Icon name="trash-outline" size={20} color="#fff" />
          <Text style={styles.actionText}>Удалить</Text>
        </TouchableOpacity>
      </View>
      <ConfirmModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onConfirm={handleDelete}
        title="Удалить историю"
        message={`Вы уверены, что хотите удалить "${story.title}"?`}
        confirmText="Удалить"
        type="danger"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111827' },
  loadingText: { color: '#9ca3af' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#374151' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 8 },
  description: { fontSize: 14, color: '#9ca3af', fontStyle: 'italic', marginBottom: 12 },
  dateContainer: { flexDirection: 'row', gap: 12 },
  date: { fontSize: 12, color: '#6b7280' },
  contentContainer: { padding: 20 },
  content: { fontSize: 16, color: '#f3f4f6', lineHeight: 24 },
  actions: { flexDirection: 'row', padding: 20, gap: 12, marginBottom: 40 },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12, borderRadius: 10, gap: 8 },
  editButton: { backgroundColor: '#f59e0b' },
  deleteButton: { backgroundColor: '#ef4444' },
  actionText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});