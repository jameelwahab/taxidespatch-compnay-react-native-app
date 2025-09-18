import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Pressable,
  TouchableNativeFeedback,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import JobList from '../../screens/Job/JobList';
import Accounts from '../../screens/Accounts/Accounts';
import { bucketUrl, colors, fonts, icons } from '../../utils';
import routes from '../routes';
import { Description, Regular } from '../../components/Typography';
import { storage } from '../../functions/mmkv';
import { selectUser, setUser } from '../../redux/reducers/userSlice';
import UserImage from '../../components/UserImage';
import { useDispatch, useSelector } from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import notificationHandler from '../../functions/notificationHandler';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';
// import PushNotification, {Importance} from 'react-native-push-notification';

const Tab = createBottomTabNavigator();

const MyBottomTabs = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(selectUser);

  const userRef = useRef(user);
  const [curRoute, setCurRoute] = useState('');

  async function requestUserPermissionAndCreateChannel() {
    const authorizationStatus = await notifee.requestPermission();
    if (authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED) {
      console.log('Notification permission granted');
    } else {
      console.log('Notification permission denied');
    }

    if (Platform.OS === 'android') {
      notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });
    }
  }

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  useEffect(() => {
    setTimeout(() => {
      requestUserPermissionAndCreateChannel();
    }, 500);

    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          break;
        case EventType.PRESS:
          notificationHandler({ navigation, notification: detail.notification });
          break;
      }
    });

    const unsubscribe1 = messaging().onMessage(async remoteMessage => {
      console.log('onMessage', remoteMessage);

      // notifee.incrementBadgeCount();
      await notifee.displayNotification({
        title: remoteMessage?.notification?.title,
        body: remoteMessage?.notification?.body,
        data: remoteMessage?.data,
        id: remoteMessage?.messageId,
        android: {
          channelId: 'default',
          // smallIcon: "ic_stat_name",
          color: colors.primary,
        },
        ios: {
          sound: 'default',
        },
      });
    });

    const unsubscribe2 = messaging().onNotificationOpenedApp(notification => {
      if (notification) {
        notificationHandler({ navigation, notification });
      }
    });

    messaging()
      .getInitialNotification()
      .then(notification => {
        if (notification) {
          notificationHandler({ navigation, notification });
        }
      });

    return () => {
      try {
        unsubscribe?.();
        unsubscribe1?.();
        unsubscribe2?.();
      } catch (e) { }
    };

  }, []);

  return (
    <Tab.Navigator
      initialRouteName={route?.params?.route || routes.dashboard}
      screenListeners={{
        state: e => {
          if (!!e?.data?.state) {
            setCurRoute(e?.data?.state?.routeNames[e?.data?.state?.index]);
          }
        },
      }}
      screenOptions={{
        tabBarButton: props => (
          <TouchableOpacity activeOpacity={1} {...props} />
        ),
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: fonts.medium,
        },

        tabBarStyle: {
          backgroundColor: colors.primary,
          height: Platform.OS == 'android' ? 60 : 80,
          // paddingTop: Platform.OS == 'android' && 3,
          paddingTop: 5,
        },
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: '#7E818F',
        // animation:"shift",
      }}>
      <Tab.Screen
        name={routes.dashboard}
        component={Dashboard}
        options={{
          title: 'Home',
          // tabBarButton: ({ onPress }) => myTabbarButton("Home", icons.home, routes.dashboard, onPress),
          tabBarIcon: ({ color }) => icons.home(color),
          tabBarLabel: ({ focused, color, children }) => (
            <Description style={{ marginTop: 2 }} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.joblist}
        component={JobList}
        options={{
          title: 'Jobs',
          // tabBarButton: ({ onPress }) => myTabbarButton("Jobs", icons.job, routes.joblist, onPress),
          tabBarIcon: ({ color }) => icons.job(color),
          tabBarLabel: ({ focused, color, children }) => (
            <Description style={{ marginTop: 2 }} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.drawerDriver}
        component={Driver}
        options={{
          title: 'Drivers',
          // tabBarButton: ({ onPress }) => myTabbarButton("Drivers", icons.person, routes.drawerDriver, onPress),
          tabBarIcon: ({ color }) => icons.person(color),
          tabBarLabel: ({ focused, color, children }) => (
            <Description style={{ marginTop: 2 }} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.accounts}
        component={Accounts}
        options={{
          title: 'Profile',
          // tabBarButton: ({ onPress }) => profileTabbarButton("Account", icons.menu, routes.accounts, onPress),
          tabBarIcon: ({ focused }) => (
            <View>
              <UserImage
                image={user?.logo}
                size={30}
                borderWidth={0}
                name={user?.name}
              />


              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: -5,
                  backgroundColor: focused ? colors.white : '#7E818F',
                  padding: 2,
                  borderRadius: 50,
                }}>
                {icons.menu(focused ? colors.black : colors.white, 10)}
              </View>
            </View>
          ),

          tabBarLabel: ({ focused, color, children }) => (
            <Description
              style={{ marginTop: 2 }}
              fontFamily={focused ? 'B' : 'B'}
              color={color}>
              {children}
            </Description>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MyBottomTabs;
