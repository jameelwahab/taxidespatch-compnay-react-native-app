import { View, Text, TouchableOpacity, Pressable, TouchableNativeFeedback } from 'react-native'
import React, { useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import JobList from '../../screens/Job/JobList';
import Accounts from '../../screens/Accounts';
import { colors, fonts, icons } from '../../utils';
import routes from '../routes';
import { Description } from '../../components/Typography';
import RootView from '../../components/RootView';
import { Flex } from '../../UIComponents/FlexViews';

const MyBottomTabs = () => {
	const [curRoute, setCurRoute] = useState("");
	const Tab = createBottomTabNavigator();
	console.log(curRoute, "curRoute")
	const myTabbarButton = (text, icon, route, onPress) => {
		const isSelected = route == curRoute;
		return (
			<Flex flex={1} alignItems="center" justifyContent="flex-end" >
				<Pressable
					onPress={onPress}
					style={{ backgroundColor: isSelected ? colors.secondary : colors.primary, borderRadius: 100, width: 80, alignItems: "center", height: 40 }}>
					<Flex mt={3} alignItems="center">
						{icon(isSelected ? colors.white : "#7E818F", 18)}
					</Flex>
					<Flex mt={2}>
						<Description color={isSelected ? colors.white : "#7E818F"} fontFamily='B'  >{text}</Description>
					</Flex>
				</Pressable>
			</Flex>
		)
	}

	const profileTabbarButton = (text, icon, route, onPress) => {
		const isSelected = route == curRoute;
		return (
			<Flex flex={1} alignItems="center" justifyContent="flex-end" >
				<Pressable
					onPress={onPress}
					style={{ backgroundColor: isSelected ? colors.secondary : colors.primary, borderRadius: 100, width: 80, alignItems: "center", justifyContent: "center", height: 40 }}>
					<Flex alignItems="center">
						<View>
							<View style={{ height: 22, width: 22, borderRadius: 15, overflow: "hidden" }}>
								{icons.profile(22)}
							</View>
							{/* <View style={{
								position: "absolute",
								bottom: 0,
								right: -5,
								backgroundColor: isSelected ? colors.white : "#7E818F",
								padding: 2,
								borderRadius: 50,
							}}>
								{icons.menu((isSelected ? colors.black : colors.white), 10)}
							</View> */}
						</View>
					</Flex>
					<Flex >
						<Description color={isSelected ? colors.white : "#7E818F"} fontFamily='B'  >{text}</Description>
					</Flex>
				</Pressable>
			</Flex>
		)
	}

	return (
		<Tab.Navigator
			// android_ripple={null}
			screenListeners={{
				state: (e) => {
					if (!!e?.data?.state) {
						setCurRoute(e?.data?.state?.routeNames[e?.data?.state?.index])
					}
				},
			}}

			screenOptions={{
				tabBarButton: (props) => <TouchableOpacity activeOpacity={1} {...props} />,
				headerShown: false,
				tabBarLabelStyle: {
					fontSize: 12,
					fontFamily: fonts.medium
				},
				tabBarStyle: {
					backgroundColor: colors.primary
				},
				tabBarActiveTintColor: colors.white,
				tabBarInactiveTintColor: "#7E818F",
				// animation:"shift",


			}}>

			<Tab.Screen
				name={routes.dashboard} component={Dashboard}
				options={{
					title: "Home",
					tabBarButton: ({ onPress }) => myTabbarButton("Home", icons.home, routes.dashboard, onPress),
					tabBarIcon: ({ color }) => icons.home(color),
					// tabBarLabel: ({ focused, color, children }) =>
					// 	<Description style={{ marginTop: 2 }} fontFamily={"B"} color={color} >{children}</Description>
				}}
			/>

			<Tab.Screen
				name={routes.joblist} component={JobList}
				options={{
					title: "Jobs",
					tabBarButton: ({ onPress }) => myTabbarButton("Jobs", icons.job, routes.joblist, onPress),
					// tabBarIcon: ({ color }) => icons.job(color),
					tabBarLabel: ({ focused, color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={"B"} color={color} >{children}</Description>
				}}
			/>


			<Tab.Screen
				name={routes.drawerDriver} component={Driver}
				options={{
					title: "Drivers",
					tabBarButton: ({ onPress }) => myTabbarButton("Drivers", icons.person, routes.drawerDriver, onPress),
					// tabBarIcon: ({ color }) => icons.person(color),
					tabBarLabel: ({ focused, color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={"B"} color={color} >{children}</Description>
				}}
			/>


			<Tab.Screen
				name={routes.accounts} component={Accounts}
				options={{
					title: "Account",
					tabBarButton: ({ onPress }) => profileTabbarButton("Account", icons.menu, routes.accounts, onPress),
					tabBarIcon: ({ focused }) => <View>
						<View style={{ height: 30, width: 30, borderRadius: 15, overflow: "hidden" }}>
							{icons.profile(30)}
						</View>
						<View style={{
							position: "absolute",
							bottom: 0,
							right: -5,
							backgroundColor: focused ? colors.white : "#7E818F",
							padding: 2,
							borderRadius: 50,
						}}>
							{icons.menu((focused ? colors.black : colors.white), 10)}
						</View>
					</View>,

					tabBarLabel: ({ focused, color, children }) =>
						<Description style={{ marginTop: 2 }} fontFamily={focused ? "B" : "B"} color={color} >{children}</Description>
				}}

			/>

		</Tab.Navigator>
	)
}

export default MyBottomTabs
