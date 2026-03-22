/**
 * useFileSystem.js - Хук для управления файловой системой
 */

import { useState, useEffect, useCallback } from 'react';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Alert } from 'react-native';

const MEDIA_FOLDER = FileSystem.documentDirectory + 'media/';

export function useFileSystem() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [images, setImages] = useState([]);
  const [sounds, setSounds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const ensureMediaFolder = useCallback(async () => {
    try {
      const folderInfo = await FileSystem.getInfoAsync(MEDIA_FOLDER);
      if (!folderInfo.exists) {
        await FileSystem.makeDirectoryAsync(MEDIA_FOLDER, { intermediates: true });
      }
      setIsInitialized(true);
      return true;
    } catch (e) {
      setError(e);
      console.error('Error creating media folder:', e);
      return false;
    }
  }, []);

  const scanMediaFiles = useCallback(async () => {
    try {
      if (!isInitialized) return;
      const files = await FileSystem.readDirectoryAsync(MEDIA_FOLDER);
      const imageFiles = files.filter(f => f.match(/\.(jpg|jpeg|png|gif|webp)$/i));
      const soundFiles = files.filter(f => f.match(/\.(mp3|wav|m4a|ogg)$/i));
      setImages(imageFiles.map((f, i) => ({ id: i, name: f, uri: MEDIA_FOLDER + f })));
      setSounds(soundFiles.map((f, i) => ({ id: i, name: f.replace(/\.[^/.]+$/, ''), filename: f, uri: MEDIA_FOLDER + f })));
    } catch (e) {
      console.error('Error scanning media files:', e);
    }
  }, [isInitialized]);

  const requestPermissions = useCallback(async () => {
    await ImagePicker.requestCameraPermissionsAsync();
    await ImagePicker.requestMediaLibraryPermissionsAsync();
  }, []);

  const addImageFromGallery = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!result.canceled && result.assets?.[0]) {
      setIsLoading(true);
      const fileName = `img_${Date.now()}.jpg`;
      await FileSystem.copyAsync({ from: result.assets[0].uri, to: MEDIA_FOLDER + fileName });
      await scanMediaFiles();
      setIsLoading(false);
      return true;
    }
    return false;
  }, [scanMediaFiles]);

  const takePhoto = useCallback(async () => {
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!result.canceled && result.assets?.[0]) {
      setIsLoading(true);
      const fileName = `photo_${Date.now()}.jpg`;
      await FileSystem.copyAsync({ from: result.assets[0].uri, to: MEDIA_FOLDER + fileName });
      await scanMediaFiles();
      setIsLoading(false);
      return true;
    }
    return false;
  }, [scanMediaFiles]);

  const addSoundFile = useCallback(async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: ['audio/mpeg', 'audio/wav', 'audio/m4a', 'audio/ogg'] });
    if (result.assets?.[0]) {
      setIsLoading(true);
      const fileName = `audio_${Date.now()}.${result.assets[0].name.split('.').pop()}`;
      await FileSystem.copyAsync({ from: result.assets[0].uri, to: MEDIA_FOLDER + fileName });
      await scanMediaFiles();
      setIsLoading(false);
      return result.assets[0].name;
    }
    return null;
  }, [scanMediaFiles]);

  const deleteFile = useCallback(async (fileId, fileUri, isImage = true) => {
    await FileSystem.deleteAsync(fileUri);
    if (isImage) setImages(prev => prev.filter(i => i.id !== fileId));
    else setSounds(prev => prev.filter(s => s.id !== fileId));
  }, []);

  useEffect(() => {
    ensureMediaFolder();
    requestPermissions();
  }, []);

  useEffect(() => {
    if (isInitialized) scanMediaFiles();
  }, [isInitialized]);

  return {
    isInitialized, images, sounds, isLoading, error,
    addImageFromGallery, takePhoto, addSoundFile, deleteFile, scanMediaFiles,
  };
}