import { createDrawerNavigator } from '@react-navigation/drawer';
import routes from '../routes';
import Dashboard from '../../screens/Dashboard';
import Driver from '../../screens/Driver';
import { colors, fonts, icons } from '../../utils';
import JobList from '../../screens/Job/JobList';
import { Image, View } from 'react-native';
import { Heading } from '../../components/Typography';
import CustomDrawerContent from './CustomDrawerContent';
import { ComponentList } from './ComponentList';


const Drawer = createDrawerNavigator();

function MyDrawer() {


	return (
		<Drawer.Navigator
			drawerContent={(props) => <CustomDrawerContent {...props} />}
			screenOptions={{
				headerShown: false,
				drawerType: "front",
				// drawerActiveBackgroundColor: colors.primaryLight,
				// drawerActiveTintColor: colors.primary,
				// drawerInactiveTintColor: colors.icon,
				// drawerItemStyle: { borderRadius: 10, height: 40, },
				// drawerLabelStyle: { fontFamily: fonts.bold, },


			}}>
			{ComponentList.map((x) => (
				<Drawer.Screen
					name={x?.name}
					component={x?.component} />
			))}
		</Drawer.Navigator>
	);
}

export default MyDrawer
