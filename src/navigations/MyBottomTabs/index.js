import { View, Text, TouchableOpacity, Pressable, TouchableNativeFeedback } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import JobList from '../../screens/Job/JobList';
import Accounts from '../../screens/Accounts';
import { colors, fonts, icons } from '../../utils';
import routes from '../routes';
import { Description } from '../../components/Typography';

const MyBottomTabs = () => {

  const Tab = createBottomTabNavigator();


  return (
    <Tab.Navigator
      // android_ripple={null}

      screenOptions={{
        tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,

        headerShown: false,
        tabBarStyle: {
          height: Platform.OS == "android" ? 65 : 75,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: fonts.medium
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.icons,
        animation:"shift",


      }}>

      <Tab.Screen
        name={routes.dashboard} component={Dashboard}
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => icons.home(color),
          tabBarLabel: ({ focused, color, children }) =>
            <Description style={{ marginTop: 2 }} fontFamily={focused ? "B" : "M"} color={color} >{children}</Description>
        }}
      />

      <Tab.Screen
        name={routes.joblist} component={JobList}
        options={{
          title: "Jobs",
          tabBarIcon: ({ color }) => icons.job(color),
          tabBarLabel: ({ focused, color, children }) =>
            <Description style={{ marginTop: 2 }}  fontFamily={focused ? "B" : "M"} color={color} >{children}</Description>
        }}
      />


      <Tab.Screen
        name={routes.drawerDriver} component={Driver}
        options={{
          title: "Drivers",
          tabBarIcon: ({ color }) => icons.person(color),
          tabBarLabel: ({ focused, color, children }) =>
            <Description style={{ marginTop: 2 }} fontFamily={focused ? "B" : "M"} color={color} >{children}</Description>
        }}
      />


      <Tab.Screen
        name={routes.accounts} component={Accounts}
        options={{
          title: "Account",
          tabBarIcon: ({ focused }) => <View>
            <View style={{ height: 30, width: 30, borderRadius: 15, overflow: "hidden" }}>
              {icons.profile(30)}
            </View>
            <View style={{
              position: "absolute",
              bottom: 0,
              right: -5,
              backgroundColor: focused ? colors.primary : "white",
              padding: 2,
              borderRadius: 50,
            }}>
              {icons.menu((focused ? colors.white : colors.icon), 10)}
            </View>
          </View>,

          tabBarLabel: ({ focused, color, children }) =>
            <Description style={{ marginTop: 2 }}  fontFamily={focused ? "B" : "M"} color={color} >{children}</Description>
        }}

      />

    </Tab.Navigator>
  )
}

export default MyBottomTabs