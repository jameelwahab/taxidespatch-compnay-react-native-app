import {NavigationContainer} from '@react-navigation/native';
import MainStack from './src/navigations';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {store} from './src/redux';
import {Provider} from 'react-redux';
import Toast, {
  BaseToast,
  ErrorToast,
  SuccessToast,
} from 'react-native-toast-message';
import {colors, fonts, googleApiKey} from './src/utils';
import {useEffect} from 'react';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import GooglePlacesSDK from 'react-native-google-places-sdk';
import {storage} from './src/functions/mmkv';
import {UPDATE_FCM_TOKEN} from './src/DAL/notification';
import messaging from '@react-native-firebase/messaging';

const toastConfig = {
  success: props => (
    <SuccessToast {...props} text1NumberOfLines={2} text2NumberOfLines={2} />
  ),
  error: props => (
    <ErrorToast {...props} text1NumberOfLines={2} text2NumberOfLines={2} />
  ),
  custom: props => (
    <SuccessToast
      {...props}
      text1NumberOfLines={2}
      text2NumberOfLines={2}
      style={{backgroundColor: props.props.bgColor, borderLeftWidth: 0}}
      text1Style={{color: colors.white, fontFamily: fonts.bold, fontSize: 16}}
      text2Style={{color: colors.white, fontFamily: fonts.bold}}
    />
  ),
};

const App = () => {
  GooglePlacesSDK.initialize(googleApiKey);

  const updateFcmToken = async () => {
    console.log('FCM______');
    const fcmToken = await messaging().getToken();
    const token = storage.getString('token');
    const oldFcm = storage.getString('fcm');
    console.log(`New FCM toekn ${fcmToken} old FCM token ${oldFcm}`);
    if (fcmToken !== oldFcm) {
      console.log('FCM Token refresh-----');
      storage.set('fcm', fcmToken);
      await UPDATE_FCM_TOKEN({
        data: {
          new_fcm_token: fcmToken,
          token: token,
        },
      });
    }
  };
  useEffect(() => {
    updateFcmToken();
    dayjs.extend(customParseFormat);
  }, []);

  return (
    <KeyboardProvider>
      <Provider store={store}>
        <GestureHandlerRootView>
          <NavigationContainer>
            <MainStack />
            <Toast config={toastConfig} />
          </NavigationContainer>
        </GestureHandlerRootView>
      </Provider>
    </KeyboardProvider>
  );
};

export default App;
