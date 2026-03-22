/**
 * ConfirmModal.js - Модальное окно подтверждения
 */

import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ConfirmModal({ visible, onClose, onConfirm, title, message, confirmText = 'Удалить', cancelText = 'Отмена', type = 'danger' }) {
  const getIcon = () => {
    switch (type) {
      case 'danger': return 'alert-circle';
      case 'warning': return 'warning';
      default: return 'information-circle';
    }
  };
  const getColor = () => {
    switch (type) {
      case 'danger': return '#ef4444';
      case 'warning': return '#f59e0b';
      default: return '#8b5cf6';
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={[styles.iconContainer, { backgroundColor: `${getColor()}20` }]}>
            <Icon name={getIcon()} size={40} color={getColor()} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}><Text style={styles.cancelText}>{cancelText}</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.confirmButton, { backgroundColor: getColor() }]} onPress={onConfirm}><Text style={styles.confirmText}>{confirmText}</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: '#1f2937', borderRadius: 20, padding: 24, width: '80%', alignItems: 'center' },
  iconContainer: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#f3f4f6', marginBottom: 8 },
  message: { fontSize: 14, color: '#9ca3af', textAlign: 'center', marginBottom: 24 },
  buttons: { flexDirection: 'row', gap: 12, width: '100%' },
  button: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  cancelButton: { backgroundColor: '#374151' },
  confirmButton: { backgroundColor: '#ef4444' },
  cancelText: { color: '#f3f4f6' },
  confirmText: { color: '#fff', fontWeight: '600' },
});