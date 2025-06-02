import { createNativeStackNavigator } from '@react-navigation/native-stack';
import routes from './routes';
import Login from '../screens/Auth';
import Dashboard from '../screens/Dashboard';
import MainDrawer from './Nested/Drawer';
import { useEffect } from 'react';
import { hideSplash } from 'react-native-splash-view';

const Stack = createNativeStackNavigator();

const MainStack = () => {

	useEffect(()=>{
		hideSplash()
	},[])

	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>
			<Stack.Screen name={routes.login} component={Login} />
			<Stack.Screen name={routes.drawer} component={MainDrawer} />
		</Stack.Navigator>
	);
}

export default MainStack
