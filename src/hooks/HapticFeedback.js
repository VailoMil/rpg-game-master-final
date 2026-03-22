/**
 * HapticFeedback.js - Хук для тактильной обратной связи
 */

import { Platform, Vibration } from 'react-native';
import * as Haptics from 'expo-haptics';

export const triggerHaptic = async (type = 'light') => {
  if (Platform.OS === 'ios') {
    switch (type) {
      case 'light': await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); break;
      case 'medium': await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); break;
      case 'heavy': await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); break;
      case 'success': await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); break;
      case 'warning': await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); break;
      case 'error': await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); break;
      default: await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } else if (Platform.OS === 'android' && Platform.Version >= 26) {
    const durations = { light: 10, medium: 20, heavy: 40 };
    Vibration.vibrate(durations[type] || 10);
  }
};

export const withHaptic = (WrappedComponent, hapticType = 'light') => {
  return (props) => {
    const handlePress = async () => {
      await triggerHaptic(hapticType);
      if (props.onPress) props.onPress();
    };
    return <WrappedComponent {...props} onPress={handlePress} />;
  };
};