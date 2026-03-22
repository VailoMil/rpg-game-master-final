/**
 * LoadingSpinner.js - Анимированный индикатор загрузки
 */

import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, Easing } from 'react-native';

export default function LoadingSpinner({ size = 40, color = '#8b5cf6' }) {
  const rotateValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateValue, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleValue, { toValue: 1.2, duration: 500, useNativeDriver: true }),
        Animated.timing(scaleValue, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const spin = rotateValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.spinner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: size / 8,
            borderColor: color,
            borderTopColor: 'transparent',
            transform: [{ rotate: spin }, { scale: scaleValue }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: 'center', alignItems: 'center', padding: 20 },
  spinner: { borderWidth: 4, borderStyle: 'solid' },
});