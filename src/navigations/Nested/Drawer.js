import { createDrawerNavigator } from '@react-navigation/drawer';
import routes from '../routes';
import Dashboard from '../../screens/Dashboard';

const Drawer = createDrawerNavigator();

function MainDrawer() {
	return (
		<Drawer.Navigator screenOptions={{ headerShown: false }}>
			<Drawer.Screen name={routes.dashboard} component={Dashboard} />
		</Drawer.Navigator>
	);
}

export default MainDrawer
