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
import React, {useEffect, useRef, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import JobList from '../../screens/Job/JobList';
import Accounts from '../../screens/Accounts/Accounts';
import {bucketUrl, colors, fonts, icons} from '../../utils';
import routes from '../routes';
import {Description, Regular} from '../../components/Typography';
import {storage} from '../../functions/mmkv';
import {selectUser, setUser} from '../../redux/reducers/userSlice';
import UserImage from '../../components/UserImage';
import {useDispatch, useSelector} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import PushNotification, {Importance} from 'react-native-push-notification';

const Tab = createBottomTabNavigator();

const MyBottomTabs = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {user} = useSelector(selectUser);

  const userRef = useRef(user);
  const [curRoute, setCurRoute] = useState('');
  // console.log('Routes', route?.params?.route);

  // android and ios request permission
  async function requestUserPermission() {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Android Notification permission granted ');
      } else {
        console.log('Android Notification permission denied ');
      }
    } else if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('iOS Authorization status:', authStatus);
      }
    }
  }

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  useEffect(() => {
    setTimeout(() => {
      requestUserPermission();
    }, 500);

    PushNotification.configure({
      onRegister: function (token) {
        console.log('TOKEN:', token);
      },

      onNotification: function (notification) {
        console.log('Notification click');
        console.log('NOTIFICATION:', notification);
        const jobId = notification?.data?.job_id;
        if (Platform.OS == 'ios' && notification.foreground === false) return;
        if (notification.userInteraction === true) {
          navigation.navigate(routes.jobDetail, {jobId});
        }

        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },

      onAction: function (notification) {
        console.log('ACTION:', notification.action);
        console.log('NOTIFICATION:', notification);
      },

      onRegistrationError: function (err) {
        console.error(err.message, err);
      },

      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      popInitialNotification: true,

      requestPermissions: true,
    });

    // create channel Id
    PushNotification.createChannel(
      {
        channelId: 'channel-id',
        channelName: 'My channel',
        channelDescription: 'A channel to categorise your notifications',
        playSound: true,
        soundName: 'default',
        importance: Importance.HIGH,
        vibrate: true,
      },
      created => console.log(`createChannel returned '${created}'`),
    );

    const unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
      if (remoteMessage) {
        const jobId = remoteMessage.data?.job_id;
        if (jobId) {
          navigation.navigate(routes.jobDetail, {jobId});
        }
      }
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          const jobId = remoteMessage.data?.job_id;
          if (jobId) {
            navigation.navigate(routes.jobDetail, {jobId});
          }
        }
      });

    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      console.log('FCM forground message arrived!', remoteMessage);
      const currentUser = userRef.current;
      console.log('Current user', currentUser);
      if (currentUser) {
        const currentCount = currentUser?.unread_count || 0;
        dispatch(
          setUser({
            ...currentUser,
            unread_count: currentCount + 1,
          }),
        );
      }
      PushNotification.localNotification({
        channelId: 'channel-id',
        title: remoteMessage.notification?.title,
        message: remoteMessage.notification?.body,
        playSound: true,
        soundName: 'default',
        importance: Importance.HIGH,
        data: remoteMessage.data,
        userInfo: remoteMessage.data,
      });
    });
    return () => {
      unsubscribeOnMessage();
      unsubscribe();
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
          tabBarIcon: ({color}) => icons.home(color),
          tabBarLabel: ({focused, color, children}) => (
            <Description style={{marginTop: 2}} fontFamily={'B'} color={color}>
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
          tabBarIcon: ({color}) => icons.job(color),
          tabBarLabel: ({focused, color, children}) => (
            <Description style={{marginTop: 2}} fontFamily={'B'} color={color}>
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
          tabBarIcon: ({color}) => icons.person(color),
          tabBarLabel: ({focused, color, children}) => (
            <Description style={{marginTop: 2}} fontFamily={'B'} color={color}>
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
          tabBarIcon: ({focused}) => (
            <View>
              <UserImage
                image={user?.logo}
                size={30}
                borderWidth={0}
                name={user?.name}
              />
              {/* {user.logo == "" ?
							<View style={{ height: 30, width: 30, borderRadius: 15, overflow: "hidden", backgroundColor: colors.white + '90', alignItems: 'center', justifyContent: 'center' }}>
								<Regular>R</Regular>
							</View> :
							<MyImage
								source={{ uri: bucketUrl + user.logo }}
								style={{ height: 30, width: 30, }}
								imageStyle={{ borderRadius: 15 }} />
						} */}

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

          tabBarLabel: ({focused, color, children}) => (
            <Description
              style={{marginTop: 2}}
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
