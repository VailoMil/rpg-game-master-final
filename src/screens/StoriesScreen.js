/**
 * StoriesScreen.js - Экран списка историй
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert, RefreshControl } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getStories, saveStory, deleteStory } from '../utils/storage';
import StoryCard from '../components/StoryCard';
import Toast from '../components/Toast';

export default function StoriesScreen({ navigation }) {
  const [stories, setStories] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStory, setEditingStory] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [description, setDescription] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { loadStories(); }, []);

  const loadStories = async () => {
    const loadedStories = await getStories();
    setStories(loadedStories);
  };

  const handleSave = async () => {
    if (!title.trim()) { Alert.alert('Ошибка', 'Введите название истории'); return; }
    const newStory = {
      id: editingStory ? editingStory.id : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      description: description.trim(),
      createdAt: editingStory ? editingStory.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveStory(newStory);
    await loadStories();
    setModalVisible(false);
    resetForm();
    Toast.show('История сохранена', 'success');
  };

  const handleEdit = (story) => {
    setEditingStory(story);
    setTitle(story.title);
    setContent(story.content);
    setDescription(story.description);
    setModalVisible(true);
  };

  const handleDelete = (story) => {
    Alert.alert('Удаление', `Удалить историю "${story.title}"?`, [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: async () => { await deleteStory(story.id); await loadStories(); Toast.show('История удалена', 'error'); } }
    ]);
  };

  const resetForm = () => {
    setEditingStory(null);
    setTitle('');
    setContent('');
    setDescription('');
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStories();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => { resetForm(); setModalVisible(true); }}>
        <Icon name="add" size={24} color="#fff" />
        <Text style={styles.addButtonText}>Новая история</Text>
      </TouchableOpacity>
      <FlatList
        data={stories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StoryCard story={item} onPress={() => navigation.navigate('StoryDetail', { storyId: item.id })} onEdit={handleEdit} onDelete={handleDelete} />}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8b5cf6" />}
        ListEmptyComponent={<View style={styles.emptyContainer}><Icon name="book-outline" size={64} color="#4b5563" /><Text style={styles.emptyText}>Нет историй</Text><Text style={styles.emptySubtext}>Создайте свою первую историю</Text></View>}
      />
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{editingStory ? 'Редактировать историю' : 'Новая история'}</Text>
            <TextInput style={styles.input} placeholder="Название истории" placeholderTextColor="#6b7280" value={title} onChangeText={setTitle} />
            <TextInput style={styles.input} placeholder="Краткое описание" placeholderTextColor="#6b7280" value={description} onChangeText={setDescription} />
            <TextInput style={[styles.input, styles.textArea]} placeholder="Содержание истории..." placeholderTextColor="#6b7280" value={content} onChangeText={setContent} multiline numberOfLines={10} textAlignVertical="top" />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}><Text style={styles.cancelButtonText}>Отмена</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.saveButton]} onPress={handleSave}><Text style={styles.saveButtonText}>Сохранить</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  addButton: { backgroundColor: '#8b5cf6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 20, padding: 12, borderRadius: 10 },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  listContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingTop: 50 },
  emptyText: { fontSize: 18, color: '#6b7280', marginTop: 16 },
  emptySubtext: { fontSize: 14, color: '#4b5563', marginTop: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#1f2937', borderRadius: 16, padding: 20, width: '90%', maxHeight: '80%' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 16 },
  input: { backgroundColor: '#374151', borderRadius: 8, padding: 12, color: '#f3f4f6', marginBottom: 12 },
  textArea: { height: 150 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  modalButton: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
  cancelButton: { backgroundColor: '#374151', marginRight: 8 },
  saveButton: { backgroundColor: '#8b5cf6', marginLeft: 8 },
  cancelButtonText: { color: '#f3f4f6' },
  saveButtonText: { color: '#fff', fontWeight: '600' },
});