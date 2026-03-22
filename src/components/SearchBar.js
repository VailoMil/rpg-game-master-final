/**
 * SearchBar.js - Компонент поиска с анимацией
 */

import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function SearchBar({ onSearch, placeholder = 'Поиск...' }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const widthAnim = useRef(new Animated.Value(40)).current;

  const expand = () => {
    setIsExpanded(true);
    Animated.timing(widthAnim, { toValue: 250, duration: 300, useNativeDriver: false }).start();
  };

  const collapse = () => {
    if (!query) {
      setIsExpanded(false);
      Animated.timing(widthAnim, { toValue: 40, duration: 300, useNativeDriver: false }).start();
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  const handleChange = (text) => {
    setQuery(text);
    onSearch(text);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.searchContainer, { width: widthAnim }]}>
        {isExpanded ? (
          <>
            <Icon name="search-outline" size={20} color="#9ca3af" style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor="#6b7280"
              value={query}
              onChangeText={handleChange}
              autoFocus
              onBlur={collapse}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
                <Icon name="close-circle" size={18} color="#9ca3af" />
              </TouchableOpacity>
            )}
          </>
        ) : (
          <TouchableOpacity onPress={expand} style={styles.iconButton}>
            <Icon name="search-outline" size={20} color="#9ca3af" />
          </TouchableOpacity>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'flex-end', paddingHorizontal: 16, paddingVertical: 8 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1f2937', borderRadius: 20, height: 40, overflow: 'hidden' },
  iconButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  searchIcon: { marginLeft: 12 },
  input: { flex: 1, color: '#f3f4f6', fontSize: 14, paddingHorizontal: 8 },
  clearButton: { paddingHorizontal: 12 },
});