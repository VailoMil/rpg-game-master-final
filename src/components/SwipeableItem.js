/**
 * SwipeableItem.js - Компонент с поддержкой свайпа для удаления
 */

import React, { useRef, useState } from 'react';
import { View, Animated, PanResponder, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function SwipeableItem({ children, onDelete, deleteThreshold = -80 }) {
  const pan = useRef(new Animated.ValueXY()).current;
  const deleteAnim = useRef(new Animated.Value(0)).current;
  const [isSwiping, setIsSwiping] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > Math.abs(gesture.dy) && Math.abs(gesture.dx) > 10,
      onPanResponderGrant: () => setIsSwiping(true),
      onPanResponderMove: (_, gesture) => {
        if (gesture.dx < 0) {
          pan.setValue({ x: gesture.dx, y: 0 });
          deleteAnim.setValue(Math.min(Math.abs(gesture.dx) / 80, 1));
        }
      },
      onPanResponderRelease: (_, gesture) => {
        setIsSwiping(false);
        if (gesture.dx < deleteThreshold) {
          Animated.spring(pan, { toValue: { x: -200, y: 0 }, useNativeDriver: true, speed: 20 }).start(() => onDelete());
        } else {
          Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: true, speed: 12 }).start();
          Animated.spring(deleteAnim, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.deleteArea, { opacity: deleteAnim, transform: [{ scale: deleteAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }] }]}>
        <Icon name="trash-outline" size={24} color="#fff" />
      </Animated.View>
      <Animated.View style={[styles.content, { transform: [{ translateX: pan.x }] }]} {...panResponder.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'relative', overflow: 'hidden' },
  deleteArea: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ef4444' },
  content: { backgroundColor: 'transparent' },
});