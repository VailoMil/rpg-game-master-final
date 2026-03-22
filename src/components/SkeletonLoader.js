/**
 * SkeletonLoader.js - Компонент-скелетон для отображения во время загрузки
 */

import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';

export default function SkeletonLoader({ width = '100%', height = 100, borderRadius = 12 }) {
  const opacityValue = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacityValue, { toValue: 0.7, duration: 800, useNativeDriver: true }),
        Animated.timing(opacityValue, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width, height, borderRadius, opacity: opacityValue },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#374151',
    marginBottom: 12,
  },
});