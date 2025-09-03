/**
 * @format
 */

import {AppRegistry} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import PushNotification, {Importance} from 'react-native-push-notification';
import App from './App';
import {name as appName} from './app.json';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

// messaging().onMessage(async remoteMessage => {
//   console.log('FCM forground message arrived!', remoteMessage);
//   PushNotification.localNotification({
//     channelId: 'channel-id',
//     title: remoteMessage.notification?.title,
//     message: remoteMessage.notification?.body,
//     playSound: true,
//     soundName: 'default',
//     importance: Importance.HIGH,
//     data: remoteMessage.data,
//     userInfo: remoteMessage.data,
//   });
// });

AppRegistry.registerComponent(appName, () => App);
