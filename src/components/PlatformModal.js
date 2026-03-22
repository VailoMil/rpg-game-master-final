/**
 * PlatformModal.js - Компонент модального окна с адаптацией под платформу
 */

import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function PlatformModal({ visible, onClose, onConfirm, title, message, confirmText = 'OK', cancelText = 'Отмена', type = 'info' }) {
  const modalStyles = Platform.select({ ios: styles.iosModal, android: styles.androidModal, default: styles.androidModal });
  const buttonContainerStyles = Platform.select({ ios: styles.iosButtons, android: styles.androidButtons, default: styles.androidButtons });

  const getIcon = () => {
    switch (type) {
      case 'success': return { name: 'checkmark-circle', color: '#10b981' };
      case 'error': return { name: 'alert-circle', color: '#ef4444' };
      case 'warning': return { name: 'warning', color: '#f59e0b' };
      default: return { name: 'information-circle', color: '#8b5cf6' };
    }
  };
  const icon = getIcon();

  return (
    <Modal transparent visible={visible} animationType={Platform.OS === 'ios' ? 'slide' : 'fade'} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modal, modalStyles]}>
          <View style={styles.iconContainer}>
            <Icon name={icon.name} size={48} color={icon.color} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={buttonContainerStyles}>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
              <Text style={styles.cancelText}>{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.confirmButton, { backgroundColor: icon.color }]} onPress={onConfirm}>
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: '#1f2937', width: '80%', alignItems: 'center' },
  iosModal: { borderRadius: 14, padding: 20 },
  androidModal: { borderRadius: 8, padding: 24, elevation: 5 },
  iconContainer: { marginBottom: 16 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 8, textAlign: 'center' },
  message: { fontSize: 14, color: '#9ca3af', textAlign: 'center', marginBottom: 24 },
  iosButtons: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 12 },
  androidButtons: { flexDirection: 'row', justifyContent: 'flex-end', width: '100%', gap: 8 },
  button: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, minWidth: 100, alignItems: 'center' },
  cancelButton: { backgroundColor: '#374151' },
  confirmButton: { backgroundColor: '#8b5cf6' },
  cancelText: { color: '#f3f4f6', fontSize: 14 },
  confirmText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});