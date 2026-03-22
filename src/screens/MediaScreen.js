import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  FlatList,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
// import { Audio } from 'expo-av';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MEDIA_FOLDER = FileSystem.documentDirectory + 'media/';

export default function MediaScreen() {
  const [images, setImages] = useState([]);
  const [sounds, setSounds] = useState([]);
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [soundName, setSoundName] = useState('');
  const [selectedSoundFile, setSelectedSoundFile] = useState(null);

  // ========== ИНИЦИАЛИЗАЦИЯ ==========
  useEffect(() => {
    const init = async () => {
      console.log('=== MediaScreen INIT ===');
      console.log('Document directory:', FileSystem.documentDirectory);
      console.log('Media folder path:', MEDIA_FOLDER);
      
      await createMediaFolder();
      await loadMediaFiles();
      await requestPermissions();
    };
    init();

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const createMediaFolder = async () => {
    try {
      console.log('Checking if media folder exists...');
      const folderInfo = await FileSystem.getInfoAsync(MEDIA_FOLDER);
      console.log('Folder exists:', folderInfo.exists);
      
      if (!folderInfo.exists) {
        console.log('Creating media folder...');
        await FileSystem.makeDirectoryAsync(MEDIA_FOLDER, { intermediates: true });
        console.log('Media folder created successfully');
        
        // Проверяем, что папка создалась
        const checkFolder = await FileSystem.getInfoAsync(MEDIA_FOLDER);
        console.log('Verification - folder exists:', checkFolder.exists);
      } else {
        console.log('Media folder already exists');
      }
    } catch (error) {
      console.error('Error creating media folder:', error);
      Alert.alert('Ошибка', 'Не удалось создать папку для медиа: ' + error.message);
    }
  };

  const requestPermissions = async () => {
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    const { status: libraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    const { status: audioStatus } = await Audio.requestPermissionsAsync();

    console.log('Permissions - camera:', cameraStatus);
    console.log('Permissions - library:', libraryStatus);
    console.log('Permissions - audio:', audioStatus);

    if (cameraStatus !== 'granted' || libraryStatus !== 'granted') {
      Alert.alert('Предупреждение', 'Для работы с изображениями нужны разрешения');
    }
    if (audioStatus !== 'granted') {
      Alert.alert('Предупреждение', 'Для работы со звуком нужны разрешения');
    }
  };

  // ========== ЗАГРУЗКА ФАЙЛОВ ==========
  const loadMediaFiles = async () => {
    try {
      console.log('Loading media files...');
      const folderInfo = await FileSystem.getInfoAsync(MEDIA_FOLDER);
      console.log('Folder exists on load:', folderInfo.exists);
      
      if (!folderInfo.exists) {
        console.log('Folder does not exist, returning empty');
        setImages([]);
        setSounds([]);
        return;
      }
      
      const files = await FileSystem.readDirectoryAsync(MEDIA_FOLDER);
      console.log('Files in media folder:', files);
      
      const imageFiles = files.filter(file => 
        file.match(/\.(jpg|jpeg|png|gif|webp)$/i)
      );
      
      const soundFiles = files.filter(file => 
        file.match(/\.(mp3|wav|m4a|ogg)$/i)
      );

      const imageList = imageFiles.map((file, index) => ({
        id: Date.now().toString() + index,
        name: file,
        uri: MEDIA_FOLDER + file,
        createdAt: new Date().toISOString(),
      }));

      const soundList = soundFiles.map((file, index) => ({
        id: Date.now().toString() + index,
        name: file.replace(/\.[^/.]+$/, ''),
        filename: file,
        uri: MEDIA_FOLDER + file,
        createdAt: new Date().toISOString(),
      }));

      setImages(imageList);
      setSounds(soundList);
      
      await AsyncStorage.setItem('media_images', JSON.stringify(imageList));
      await AsyncStorage.setItem('media_sounds', JSON.stringify(soundList));
      
      console.log('Loaded images:', imageList.length);
      console.log('Loaded sounds:', soundList.length);
    } catch (error) {
      console.error('Error loading media files:', error);
      setImages([]);
      setSounds([]);
    }
  };

  // ========== ИЗОБРАЖЕНИЯ ==========
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      const asset = result.assets[0];
      const fileName = `img_${Date.now()}.jpg`;
      const newPath = MEDIA_FOLDER + fileName;

      try {
        console.log('Copying image from:', asset.uri);
        console.log('Copying image to:', newPath);
        
        await FileSystem.copyAsync({
          from: asset.uri,
          to: newPath,
        });
        
        console.log('Image copied successfully');
        await loadMediaFiles();
        Alert.alert('Успех', 'Изображение добавлено');
      } catch (error) {
        console.error('Error saving image:', error);
        Alert.alert('Ошибка', 'Не удалось сохранить изображение: ' + error.message);
      }
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      const asset = result.assets[0];
      const fileName = `photo_${Date.now()}.jpg`;
      const newPath = MEDIA_FOLDER + fileName;

      try {
        await FileSystem.copyAsync({
          from: asset.uri,
          to: newPath,
        });
        
        await loadMediaFiles();
        Alert.alert('Успех', 'Фото добавлено');
      } catch (error) {
        console.error('Error saving photo:', error);
        Alert.alert('Ошибка', 'Не удалось сохранить фото');
      }
    }
  };

  const deleteImage = async (imageId, imageUri) => {
    Alert.alert(
      'Удалить изображение?',
      'Это действие нельзя отменить',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await FileSystem.deleteAsync(imageUri);
              setImages(prev => prev.filter(img => img.id !== imageId));
              Alert.alert('Успех', 'Изображение удалено');
            } catch (error) {
              console.error('Error deleting image:', error);
              Alert.alert('Ошибка', 'Не удалось удалить изображение');
            }
          },
        },
      ]
    );
  };

  // ========== ЗВУКИ ==========
  const pickSoundFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['audio/mpeg', 'audio/wav', 'audio/m4a', 'audio/ogg'],
      });

      if (result.assets && result.assets[0]) {
        setSelectedSoundFile(result.assets[0]);
        setModalVisible(true);
      }
    } catch (error) {
      console.error('Error picking sound:', error);
      Alert.alert('Ошибка', 'Не удалось выбрать файл');
    }
  };

  const saveSound = async () => {
    if (!soundName.trim()) {
      Alert.alert('Ошибка', 'Введите название звука');
      return;
    }

    if (!selectedSoundFile) {
      Alert.alert('Ошибка', 'Файл не выбран');
      return;
    }

    const fileExtension = selectedSoundFile.name.split('.').pop();
    const fileName = `${soundName.trim()}_${Date.now()}.${fileExtension}`;
    const newPath = MEDIA_FOLDER + fileName;

    try {
      await FileSystem.copyAsync({
        from: selectedSoundFile.uri,
        to: newPath,
      });

      await loadMediaFiles();
      setModalVisible(false);
      setSoundName('');
      setSelectedSoundFile(null);
      Alert.alert('Успех', `Звук "${soundName}" добавлен`);
    } catch (error) {
      console.error('Error saving sound:', error);
      Alert.alert('Ошибка', 'Не удалось сохранить звук');
    }
  };

  const playSound = async (soundItem) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: soundItem.uri },
        { shouldPlay: true }
      );

      setSound(newSound);
      setCurrentSound(soundItem);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
          setCurrentSound(null);
        }
      });
    } catch (error) {
      console.error('Error playing sound:', error);
      Alert.alert('Ошибка', 'Не удалось воспроизвести звук');
    }
  };

  const stopSound = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setIsPlaying(false);
      setCurrentSound(null);
      setSound(null);
    }
  };

  const deleteSound = async (soundItem) => {
    Alert.alert(
      'Удалить звук?',
      `Удалить "${soundItem.name}"?`,
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await FileSystem.deleteAsync(soundItem.uri);
              setSounds(prev => prev.filter(s => s.id !== soundItem.id));
              if (currentSound?.id === soundItem.id) {
                await stopSound();
              }
              Alert.alert('Успех', 'Звук удален');
            } catch (error) {
              console.error('Error deleting sound:', error);
              Alert.alert('Ошибка', 'Не удалось удалить звук');
            }
          },
        },
      ]
    );
  };

  // ========== RENDER ==========
  const renderSoundItem = ({ item }) => (
    <View style={styles.soundItem}>
      <TouchableOpacity
        style={styles.soundPlayButton}
        onPress={() => playSound(item)}
      >
        <Icon
          name={currentSound?.id === item.id && isPlaying ? 'pause-circle' : 'play-circle'}
          size={40}
          color="#8b5cf6"
        />
        <View style={styles.soundInfo}>
          <Text style={styles.soundName}>{item.name}</Text>
          <Text style={styles.soundDate}>
            {new Date(item.createdAt).toLocaleDateString('ru-RU')}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteSoundButton}
        onPress={() => deleteSound(item)}
      >
        <Icon name="trash-outline" size={22} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  const renderImageItem = ({ item }) => (
    <View style={styles.imageCard}>
      <Image source={{ uri: item.uri }} style={styles.image} />
      <TouchableOpacity
        style={styles.deleteImageButton}
        onPress={() => deleteImage(item.id, item.uri)}
      >
        <Icon name="close-circle" size={24} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Медиатека</Text>
        <Text style={styles.subtitle}>Добавьте свои изображения и звуки</Text>
      </View>

      {/* Звуковая секция */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Мои звуки</Text>
          <TouchableOpacity style={styles.addButton} onPress={pickSoundFile}>
            <Icon name="add-circle-outline" size={24} color="#8b5cf6" />
            <Text style={styles.addButtonText}>Добавить</Text>
          </TouchableOpacity>
        </View>

        {isPlaying && currentSound && (
          <View style={styles.nowPlaying}>
            <Icon name="volume-high" size={20} color="#10b981" />
            <Text style={styles.nowPlayingText}>
              Сейчас играет: {currentSound.name}
            </Text>
            <TouchableOpacity onPress={stopSound}>
              <Icon name="stop-circle" size={24} color="#ef4444" />
            </TouchableOpacity>
          </View>
        )}

        {sounds.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="musical-notes-outline" size={48} color="#4b5563" />
            <Text style={styles.emptyText}>Нет звуков</Text>
            <Text style={styles.emptySubtext}>
              Нажмите "Добавить", чтобы загрузить свой звуковой файл
            </Text>
            <Text style={styles.emptyHint}>
              Поддерживаемые форматы: MP3, WAV, M4A, OGG
            </Text>
          </View>
        ) : (
          <FlatList
            data={sounds}
            renderItem={renderSoundItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </View>

      {/* Изображения */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Мои изображения</Text>
          <View style={styles.imageActions}>
            <TouchableOpacity onPress={takePhoto} style={styles.imageActionButton}>
              <Icon name="camera-outline" size={22} color="#8b5cf6" />
            </TouchableOpacity>
            <TouchableOpacity onPress={pickImage} style={styles.imageActionButton}>
              <Icon name="images-outline" size={22} color="#8b5cf6" />
            </TouchableOpacity>
          </View>
        </View>

        {images.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="image-outline" size={48} color="#4b5563" />
            <Text style={styles.emptyText}>Нет изображений</Text>
            <Text style={styles.emptySubtext}>
              Сделайте фото или выберите из галереи
            </Text>
          </View>
        ) : (
          <FlatList
            data={images}
            renderItem={renderImageItem}
            keyExtractor={(item) => item.id}
            numColumns={3}
            scrollEnabled={false}
            contentContainerStyle={styles.imagesGrid}
          />
        )}
      </View>

      {/* Модальное окно добавления звука */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          setSoundName('');
          setSelectedSoundFile(null);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Добавить звук</Text>

            {selectedSoundFile && (
              <View style={styles.selectedFile}>
                <Icon name="document-outline" size={24} color="#10b981" />
                <Text style={styles.selectedFileName}>
                  {selectedSoundFile.name}
                </Text>
              </View>
            )}

            <TextInput
              style={styles.input}
              placeholder="Название звука"
              placeholderTextColor="#6b7280"
              value={soundName}
              onChangeText={setSoundName}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  setSoundName('');
                  setSelectedSoundFile(null);
                }}
              >
                <Text style={styles.cancelButtonText}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={saveSound}
              >
                <Text style={styles.saveButtonText}>Сохранить</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.tipsSection}>
        <Icon name="bulb-outline" size={24} color="#f59e0b" />
        <Text style={styles.tipsText}>
          Используйте музыку и изображения для создания атмосферы в ваших играх!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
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
  section: {
    margin: 20,
    marginTop: 0,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f3f4f6',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#8b5cf6',
    marginLeft: 4,
    fontSize: 14,
  },
  imageActionButton: {
    backgroundColor: '#1f2937',
    padding: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  imageActions: {
    flexDirection: 'row',
  },
  emptyContainer: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 16,
    marginTop: 12,
  },
  emptySubtext: {
    color: '#4b5563',
    fontSize: 12,
    marginTop: 4,
  },
  emptyHint: {
    color: '#6b7280',
    fontSize: 10,
    marginTop: 8,
  },
  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  nowPlayingText: {
    flex: 1,
    color: '#10b981',
    fontSize: 14,
  },
  soundItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    borderRadius: 12,
    marginBottom: 8,
    padding: 8,
  },
  soundPlayButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  soundInfo: {
    marginLeft: 12,
  },
  soundName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#f3f4f6',
  },
  soundDate: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 2,
  },
  deleteSoundButton: {
    padding: 12,
  },
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  imageCard: {
    width: '31%',
    aspectRatio: 1,
    margin: '1%',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  deleteImageButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#00000080',
    borderRadius: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 20,
    width: '85%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f3f4f6',
    marginBottom: 16,
  },
  selectedFile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  selectedFileName: {
    color: '#10b981',
    marginLeft: 8,
    fontSize: 12,
    flex: 1,
  },
  input: {
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 12,
    color: '#f3f4f6',
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#374151',
  },
  saveButton: {
    backgroundColor: '#8b5cf6',
  },
  cancelButtonText: {
    color: '#f3f4f6',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  tipsSection: {
    flexDirection: 'row',
    backgroundColor: '#1f2937',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  tipsText: {
    flex: 1,
    color: '#f3f4f6',
    marginLeft: 12,
    fontSize: 14,
  },
});