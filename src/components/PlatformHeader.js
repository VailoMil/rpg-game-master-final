/**
 * PlatformHeader.js - Компонент заголовка с адаптацией под платформу
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getStatusBarHeight, hasNotch } from '../utils/platformUtils';

export default function PlatformHeader({ title, onBack, showBack = false, rightComponent }) {
  const backIcon = Platform.select({ ios: 'chevron-back', android: 'arrow-back', default: 'arrow-back' });
  const headerStyles = Platform.select({ ios: styles.iosHeader, android: styles.androidHeader, default: styles.androidHeader });
  const titleStyles = Platform.select({ ios: styles.iosTitle, android: styles.androidTitle, default: styles.androidTitle });

  return (
    <View style={[styles.container, headerStyles, { paddingTop: getStatusBarHeight() }]}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Icon name={backIcon} size={24} color="#f3f4f6" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.centerContainer}>
        <Text style={titleStyles} numberOfLines={1}>{title}</Text>
      </View>
      <View style={styles.rightContainer}>{rightComponent}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#1f2937', borderBottomWidth: 1, borderBottomColor: '#374151' },
  iosHeader: { height: 96 },
  androidHeader: { height: 72 },
  leftContainer: { width: 50, alignItems: 'flex-start' },
  centerContainer: { flex: 1, alignItems: 'center' },
  rightContainer: { width: 50, alignItems: 'flex-end' },
  iosTitle: { fontSize: 20, fontWeight: '600', color: '#f3f4f6' },
  androidTitle: { fontSize: 20, fontWeight: '500', color: '#f3f4f6' },
  backButton: { padding: 8, marginLeft: -8 },
});