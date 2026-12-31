import { Alert, Platform } from 'react-native';

// Alert.alert does nothing in react-native-web, so the browser build uses window.alert.
export function showAlert(title: string, message: string) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}
