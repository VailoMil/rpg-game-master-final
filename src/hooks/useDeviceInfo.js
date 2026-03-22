/**
 * useDeviceInfo.js - Хук для получения информации об устройстве
 */

import { useState, useEffect } from 'react';
import { Dimensions, Platform, PixelRatio } from 'react-native';

export function useDeviceInfo() {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const isTablet = dimensions.width >= 768;
  const isLandscape = dimensions.width > dimensions.height;
  const scale = PixelRatio.get();
  const fontScale = PixelRatio.getFontScale();

  return {
    width: dimensions.width,
    height: dimensions.height,
    isTablet,
    isLandscape,
    scale,
    fontScale,
    platform: Platform.OS,
    isIOS: Platform.OS === 'ios',
    isAndroid: Platform.OS === 'android',
  };
}