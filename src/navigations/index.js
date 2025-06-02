import { createNativeStackNavigator } from '@react-navigation/native-stack';
import routes from './routes';
import Login from '../screens/Auth';
import Dashboard from '../screens/Dashboard';
import MainDrawer from './Nested/Drawer';
import EditAddDriver from '../screens/Driver/EditAddDriver';

const Stack = createNativeStackNavigator();

const MainStack = () => {
	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>
			<Stack.Screen name={routes.login} component={Login} />
			<Stack.Screen name={routes.drawer} component={MainDrawer} />

			<Stack.Screen name={routes.addEditDriver} component={EditAddDriver} />
		</Stack.Navigator>
	);
}

export default MainStack
