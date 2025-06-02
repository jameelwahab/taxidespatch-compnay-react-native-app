import { createDrawerNavigator } from '@react-navigation/drawer';
import routes from '../routes';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import { colors, icons } from '../../utils';

const Drawer = createDrawerNavigator();

function MainDrawer() {
	return (
		<Drawer.Navigator
			screenOptions={{
				headerShown: false,
				drawerType: "front"
			}}>
			{/* <Drawer.Screen
				name={routes.dashboard}
				component={Dashboard}
				options={{
					title: "Dashboard",
					drawerIcon: ({ focused }) =>
						icons.menu(focused ? colors.primary : colors.icon)
				}} /> */}
			<Drawer.Screen
				name={routes.drawerDriver}
				component={Driver}
				options={{
					title: "Driver",
					drawerIcon: ({ focused }) =>
						icons.person(focused ? colors.primary : colors.icon)
				}}
			/>
		</Drawer.Navigator>
	);
}

export default MainDrawer
