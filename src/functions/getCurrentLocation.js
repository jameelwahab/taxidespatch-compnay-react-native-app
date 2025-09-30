import Geolocation from '@react-native-community/geolocation';
import {PermissionsAndroid, Platform} from 'react-native';
import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';

const getCurrentLocation = async () => {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      return false;
    } else if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      const isEnabled = await isLocationEnabled();
      if (!isEnabled) {
        await promptForEnableLocationIfNeeded();
      }
    }
  }

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => {
        resolve(position.coords);
      },
      error => {
        console.log(error, 'error getCurrentPosition');
        reject(error);
      },
      {enableHighAccuracy: false, timeout: 10000, maximumAge: 10000},
    );
  });
};

export default getCurrentLocation;
