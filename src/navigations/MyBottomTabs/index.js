import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Pressable,
  TouchableNativeFeedback,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import JobList from '../../screens/Job/JobList';
import Accounts from '../../screens/Accounts/Accounts';
import {bucketUrl, colors, fonts, icons} from '../../utils';
import routes from '../routes';
import {Description, Regular} from '../../components/Typography';
import {storage} from '../../functions/mmkv';
import MyImage from '../../components/MyImage';
import EditProfile from '../../screens/Accounts/EditProfile';
import {selectUser} from '../../redux/reducers/userSlice';
import UserImage from '../../components/UserImage';
import { useSelector } from 'react-redux';

const Tab = createBottomTabNavigator();

const MyBottomTabs = ({navigation, route}) => {
  const {user} = useSelector(selectUser);
  const [curRoute, setCurRoute] = useState('');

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
          // height: 60,
          // paddingTop:3,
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
          title: 'Account',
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
