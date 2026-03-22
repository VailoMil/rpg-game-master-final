/**
 * StoryEditScreen.js - Экран редактирования истории
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getStories, saveStory } from '../utils/storage';
import Toast from '../components/Toast';

export default function StoryEditScreen({ route, navigation }) {
  const { storyId } = route.params || {};
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (storyId) {
      loadStory();
    }
  }, []);

  const loadStory = async () => {
    const stories = await getStories();
    const story = stories.find(s => s.id === storyId);
    if (story) {
      setTitle(story.title);
      setDescription(story.description || '');
      setContent(story.content || '');
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Ошибка', 'Введите название истории');
      return;
    }
    setIsLoading(true);
    const newStory = {
      id: storyId || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      content: content.trim(),
      createdAt: storyId ? undefined : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveStory(newStory);
    Toast.show(storyId ? 'История обновлена' : 'История создана', 'success');
    navigation.goBack();
    setIsLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Название *</Text>
        <TextInput style={styles.input} placeholder="Введите название истории" placeholderTextColor="#6b7280" value={title} onChangeText={setTitle} />
        <Text style={styles.label}>Описание</Text>
        <TextInput style={styles.input} placeholder="Краткое описание" placeholderTextColor="#6b7280" value={description} onChangeText={setDescription} multiline numberOfLines={3} />
        <Text style={styles.label}>Содержание</Text>
        <TextInput style={[styles.input, styles.textArea]} placeholder="Текст истории..." placeholderTextColor="#6b7280" value={content} onChangeText={setContent} multiline numberOfLines={15} textAlignVertical="top" />
        <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={isLoading}>
          <Icon name="save-outline" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>{isLoading ? 'Сохранение...' : 'Сохранить'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  form: { padding: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#f3f4f6', marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#1f2937', borderRadius: 8, padding: 12, color: '#f3f4f6', fontSize: 16 },
  textArea: { height: 250, textAlignVertical: 'top' },
  saveButton: { backgroundColor: '#8b5cf6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 10, marginTop: 24, marginBottom: 40 },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
});