/**
 * GeneratorsScreen.js - Экран генераторов
 * Генерирует персонажей, события, локации с аватарками из медиатеки
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as FileSystem from 'expo-file-system/legacy';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateCharacter, generateEvent, generateLocation, rollDice } from '../utils/generators';

const MEDIA_FOLDER = FileSystem.documentDirectory + 'media/';

export default function GeneratorsScreen() {
  const [character, setCharacter] = useState(null);
  const [event, setEvent] = useState(null);
  const [location, setLocation] = useState(null);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  // Загружаем изображения из медиатеки при монтировании
  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    try {
      const folderInfo = await FileSystem.getInfoAsync(MEDIA_FOLDER);
      if (!folderInfo.exists) return;
      
      const files = await FileSystem.readDirectoryAsync(MEDIA_FOLDER);
      const imageFiles = files.filter(file => 
        file.match(/\.(jpg|jpeg|png|gif|webp)$/i)
      );
      
      const imageList = imageFiles.map((file, index) => ({
        id: index,
        name: file,
        uri: MEDIA_FOLDER + file,
      }));
      
      setImages(imageList);
    } catch (error) {
      console.error('Error loading images:', error);
    }
  };

  // Выбор случайного аватара из загруженных изображений
  const getRandomAvatar = () => {
    if (images.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex].uri;
  };

  const generateNewCharacter = async () => {
    setIsLoading(true);
    try {
      const newCharacter = generateCharacter();
      const avatar = getRandomAvatar();
      setCharacter({ ...newCharacter, avatar });
    } catch (error) {
      console.error('Error generating character:', error);
      Alert.alert('Ошибка', 'Не удалось сгенерировать персонажа');
    } finally {
      setIsLoading(false);
    }
  };

  const generateNewEvent = () => {
    setEvent(generateEvent());
  };

  const generateNewLocation = () => {
    setLocation(generateLocation());
  };

  const customDiceRoll = () => {
    Alert.prompt('Бросок кубика', 'Введите количество граней (2-100)', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Бросить',
        onPress: (sides) => {
          const num = parseInt(sides);
          if (isNaN(num) || num < 2 || num > 100) {
            Alert.alert('Ошибка', 'Введите число от 2 до 100');
            return;
          }
          const result = rollDice(num);
          Alert.alert('Результат броска', `d${num}: ${result.total}`);
        },
      },
    ], 'plain-text');
  };

  // Форматирование модификатора характеристики
  const getModifier = (value) => {
    const mod = Math.floor((value - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  };

  // Получение цвета для модификатора
  const getModifierColor = (value) => {
    const mod = Math.floor((value - 10) / 2);
    if (mod >= 3) return '#10b981';
    if (mod >= 1) return '#8b5cf6';
    if (mod >= 0) return '#f59e0b';
    if (mod >= -1) return '#ef4444';
    return '#6b7280';
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8b5cf6" />
        <Text style={styles.loadingText}>Генерация персонажа...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Генераторы</Text>
        <Text style={styles.subtitle}>Создай уникальный контент для своей игры</Text>
      </View>

      {/* Генератор персонажа */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="person-outline" size={28} color="#ef4444" />
          <Text style={styles.cardTitle}>Генератор персонажа</Text>
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateNewCharacter}>
          <Icon name="refresh-outline" size={20} color="#fff" />
          <Text style={styles.generateButtonText}>Сгенерировать</Text>
        </TouchableOpacity>

        {character && (
          <View style={styles.resultContainer}>
            {/* Аватар */}
            {character.avatar ? (
              <Image source={{ uri: character.avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Icon name="person-outline" size={50} color="#6b7280" />
              </View>
            )}

            {/* Имя и основные характеристики */}
            <Text style={styles.characterName}>{character.name}</Text>
            <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: '#ef444420' }]}>
                <Text style={[styles.badgeText, { color: '#ef4444' }]}>{character.class}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: '#10b98120' }]}>
                <Text style={[styles.badgeText, { color: '#10b981' }]}>{character.race}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: '#8b5cf620' }]}>
                <Text style={[styles.badgeText, { color: '#8b5cf6' }]}>Ур. {character.level}</Text>
              </View>
            </View>

            <Text style={styles.traitText}>«{character.trait}»</Text>

            {/* Характеристики */}
            <Text style={styles.attributesTitle}>Характеристики</Text>
            <View style={styles.attributesGrid}>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>СИЛ</Text>
                <Text style={styles.attributeValue}>{character.strength}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.strength) }]}>
                  {getModifier(character.strength)}
                </Text>
              </View>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>ЛОВ</Text>
                <Text style={styles.attributeValue}>{character.dexterity}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.dexterity) }]}>
                  {getModifier(character.dexterity)}
                </Text>
              </View>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>ВЫН</Text>
                <Text style={styles.attributeValue}>{character.constitution}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.constitution) }]}>
                  {getModifier(character.constitution)}
                </Text>
              </View>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>ИНТ</Text>
                <Text style={styles.attributeValue}>{character.intelligence}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.intelligence) }]}>
                  {getModifier(character.intelligence)}
                </Text>
              </View>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>МУД</Text>
                <Text style={styles.attributeValue}>{character.wisdom}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.wisdom) }]}>
                  {getModifier(character.wisdom)}
                </Text>
              </View>
              <View style={styles.attributeItem}>
                <Text style={styles.attributeLabel}>ХАР</Text>
                <Text style={styles.attributeValue}>{character.charisma}</Text>
                <Text style={[styles.attributeMod, { color: getModifierColor(character.charisma) }]}>
                  {getModifier(character.charisma)}
                </Text>
              </View>
            </View>

            {/* Здоровье */}
            <View style={styles.hpContainer}>
              <Icon name="heart-outline" size={20} color="#ef4444" />
              <Text style={styles.hpLabel}>Здоровье</Text>
              <Text style={styles.hpValue}>{character.hp}</Text>
            </View>
          </View>
        )}
      </View>

      {/* Генератор событий */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="flash-outline" size={28} color="#f59e0b" />
          <Text style={styles.cardTitle}>Генератор событий</Text>
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateNewEvent}>
          <Icon name="refresh-outline" size={20} color="#fff" />
          <Text style={styles.generateButtonText}>Сгенерировать</Text>
        </TouchableOpacity>

        {event && (
          <View style={styles.resultContainer}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventDescription}>{event.description}</Text>
            <View style={[styles.eventType, { backgroundColor: getEventColor(event.type) + '20' }]}>
              <Text style={[styles.eventTypeText, { color: getEventColor(event.type) }]}>
                {getEventTypeName(event.type)}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Генератор локаций */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="map-outline" size={28} color="#10b981" />
          <Text style={styles.cardTitle}>Генератор локаций</Text>
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateNewLocation}>
          <Icon name="refresh-outline" size={20} color="#fff" />
          <Text style={styles.generateButtonText}>Сгенерировать</Text>
        </TouchableOpacity>

        {location && (
          <View style={styles.resultContainer}>
            <Icon name="location-outline" size={32} color="#10b981" />
            <Text style={styles.locationText}>{location}</Text>
          </View>
        )}
      </View>

      {/* Бросок кубика */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Icon name="dice-outline" size={28} color="#8b5cf6" />
          <Text style={styles.cardTitle}>Бросок кубика</Text>
        </View>

        <View style={styles.diceGrid}>
          {[4, 6, 8, 10, 12, 20, 100].map((sides) => (
            <TouchableOpacity
              key={sides}
              style={styles.diceButton}
              onPress={() => {
                const result = rollDice(sides);
                Alert.alert('Результат', `d${sides}: ${result.total}`);
              }}
            >
              <Text style={styles.diceButtonText}>d{sides}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.customRollButton} onPress={customDiceRoll}>
          <Icon name="options-outline" size={20} color="#fff" />
          <Text style={styles.customRollText}>Произвольный бросок</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tipContainer}>
        <Icon name="bulb-outline" size={24} color="#f59e0b" />
        <Text style={styles.tipText}>
          Совет: Добавьте изображения в медиатеку, они будут использоваться как аватарки персонажей!
        </Text>
      </View>
    </ScrollView>
  );
}

// Вспомогательные функции для событий
const getEventColor = (type) => {
  const colors = {
    encounter: '#ef4444',
    combat: '#dc2626',
    discovery: '#10b981',
    weather: '#3b82f6',
    supernatural: '#8b5cf6',
    quest: '#f59e0b',
    curse: '#6b21a5',
    magical: '#ec489a',
    normal: '#6b7280',
  };
  return colors[type] || '#6b7280';
};

const getEventTypeName = (type) => {
  const names = {
    encounter: 'Встреча',
    combat: 'Бой',
    discovery: 'Открытие',
    weather: 'Погода',
    supernatural: 'Сверхъестественное',
    quest: 'Квест',
    curse: 'Проклятие',
    magical: 'Магия',
    normal: 'Обычное',
  };
  return names[type] || 'Событие';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111827',
  },
  loadingText: {
    color: '#9ca3af',
    marginTop: 12,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f3f4f6',
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    margin: 20,
    marginTop: 0,
    padding: 20,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f3f4f6',
    marginLeft: 12,
  },
  generateButton: {
    backgroundColor: '#8b5cf6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  resultContainer: {
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#8b5cf6',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#374151',
  },
  characterName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f3f4f6',
    textAlign: 'center',
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  traitText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#8b5cf6',
    textAlign: 'center',
    marginBottom: 16,
  },
  attributesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f3f4f6',
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  attributesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  attributeItem: {
    width: '30%',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  attributeLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
  attributeValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f3f4f6',
  },
  attributeMod: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  hpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1f2937',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    gap: 8,
  },
  hpLabel: {
    fontSize: 14,
    color: '#9ca3af',
  },
  hpValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f3f4f6',
    marginBottom: 8,
    textAlign: 'center',
  },
  eventDescription: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  eventType: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  eventTypeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  locationText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f3f4f6',
    textAlign: 'center',
    marginTop: 8,
  },
  diceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 16,
  },
  diceButton: {
    backgroundColor: '#374151',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  diceButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f3f4f6',
  },
  customRollButton: {
    backgroundColor: '#8b5cf6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
  },
  customRollText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
  },
  tipContainer: {
    flexDirection: 'row',
    backgroundColor: '#1f2937',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  tipText: {
    flex: 1,
    color: '#f3f4f6',
    marginLeft: 12,
    fontSize: 14,
  },
});