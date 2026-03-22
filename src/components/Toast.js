/**
 * Toast.js - Всплывающие уведомления
 */

import React, { useState, useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

let toastQueue = [];
let isShowing = false;

export default function Toast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState('success');
  const translateY = useRef(new Animated.Value(-100)).current;
  const timeoutRef = useRef(null);

  const hideToast = () => {
    Animated.timing(translateY, { toValue: -100, duration: 300, useNativeDriver: true }).start(() => {
      setVisible(false);
      processQueue();
    });
  };

  const showToast = (msg, toastType, duration = 3000) => {
    setMessage(msg);
    setType(toastType);
    setVisible(true);
    Animated.spring(translateY, { toValue: 0, useNativeDriver: true, speed: 12 }).start();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(hideToast, duration);
  };

  const processQueue = () => {
    if (toastQueue.length > 0) {
      const next = toastQueue.shift();
      showToast(next.message, next.type, next.duration);
    } else {
      isShowing = false;
    }
  };

  Toast.show = (msg, toastType = 'success', duration = 3000) => {
    if (isShowing) {
      toastQueue.push({ message: msg, type: toastType, duration });
    } else {
      isShowing = true;
      if (toastRef.current) toastRef.current.showToast(msg, toastType, duration);
    }
  };

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const getColor = () => {
    switch (type) {
      case 'success': return '#10b981';
      case 'error': return '#ef4444';
      case 'warning': return '#f59e0b';
      default: return '#8b5cf6';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return 'checkmark-circle';
      case 'error': return 'alert-circle';
      case 'warning': return 'warning';
      default: return 'information-circle';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }], backgroundColor: getColor() }]}>
      <Icon name={getIcon()} size={20} color="#fff" />
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
}

export const toastRef = React.createRef();

const styles = StyleSheet.create({
  container: {
    position: 'absolute', top: 60, left: 20, right: 20,
    flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12,
    zIndex: 1000, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, shadowRadius: 4, elevation: 5,
  },
  message: { color: '#fff', fontSize: 14, marginLeft: 10, flex: 1 },
});