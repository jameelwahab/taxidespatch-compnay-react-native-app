import { createNativeStackNavigator } from '@react-navigation/native-stack';
import routes from './routes';
import Login from '../screens/Auth';
import Dashboard from '../screens/Dashboard';
import MainDrawer from './Nested/Drawer';
import EditAddDriver from '../screens/Driver/EditAddDriver';
import { useEffect } from 'react';
import { hideSplash } from 'react-native-splash-view';
import JobAdd from '../screens/Job/JobAdd';
import MyDrawer from './MyDrawer';

const Stack = createNativeStackNavigator();

const MainStack = () => {

	useEffect(()=>{
		hideSplash()
	},[])

	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>
			<Stack.Screen name={routes.login} component={Login} />
			<Stack.Screen name={routes.drawer} component={MainDrawer} />

			<Stack.Screen name={routes.addEditDriver} component={EditAddDriver} />
			<Stack.Screen name={routes.drawer} component={MyDrawer} />
			<Stack.Screen name={routes.addJob} component={JobAdd} />
		</Stack.Navigator>
	);
}

export default MainStack
