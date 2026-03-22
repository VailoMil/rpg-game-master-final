/**
 * PlatformButton.js - Компонент кнопки с адаптацией под платформу
 */

import React, { useRef, useState, useEffect } from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, Platform } from 'react-native';

export default function PlatformButton({ title, onPress, variant = 'primary', loading = false, disabled = false, throttleTime = 500, style }) {
  const [isThrottled, setIsThrottled] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  const handlePress = () => {
    if (disabled || loading || isThrottled) return;
    setIsThrottled(true);
    if (onPress) onPress();
    timeoutRef.current = setTimeout(() => setIsThrottled(false), throttleTime);
  };

  const getButtonStyle = () => {
    const base = styles.base;
    const variantStyle = styles[variant] || styles.primary;
    const disabledStyle = (disabled || loading || isThrottled) ? styles.disabled : null;
    return [base, variantStyle, disabledStyle, style];
  };

  const getTextStyle = () => {
    const base = styles.baseText;
    const variantText = styles[`${variant}Text`] || styles.primaryText;
    const disabledText = (disabled || loading || isThrottled) ? styles.disabledText : null;
    return [base, variantText, disabledText];
  };

  return (
    <TouchableOpacity style={getButtonStyle()} onPress={handlePress} disabled={disabled || loading || isThrottled} activeOpacity={Platform.OS === 'ios' ? 0.7 : 0.8}>
      {loading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={getTextStyle()}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10, alignItems: 'center', justifyContent: 'center', minWidth: 100 },
  baseText: { fontSize: 16, fontWeight: '600' },
  primary: { backgroundColor: '#8b5cf6' },
  primaryText: { color: '#fff' },
  secondary: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#8b5cf6' },
  secondaryText: { color: '#8b5cf6' },
  danger: { backgroundColor: '#ef4444' },
  dangerText: { color: '#fff' },
  disabled: { opacity: 0.5 },
  disabledText: { opacity: 0.5 },
});