/**
 * platformUtils.js - Утилиты для определения платформы
 */

import { Platform, Dimensions, StatusBar } from 'react-native';

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isWeb = Platform.OS === 'web';

export const getOSVersion = () => {
  if (isIOS) return Platform.Version;
  if (isAndroid) return Platform.Version;
  return null;
};

export const hasNotch = () => {
  if (isIOS) {
    const { height, width } = Dimensions.get('window');
    return height >= 812 || width >= 812;
  }
  if (isAndroid) return Platform.Version >= 28;
  return false;
};

export const getStatusBarHeight = () => {
  if (isIOS) return hasNotch() ? 47 : 20;
  if (isAndroid) return StatusBar.currentHeight || 24;
  return 0;
};

export const getBottomBarHeight = () => {
  if (isIOS) return hasNotch() ? 34 : 0;
  return 0;
};