import { createDrawerNavigator } from '@react-navigation/drawer';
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

			}}>
			{ComponentList.map((x, index) => (
				<Drawer.Screen
					key={index}
					name={x?.name}
					component={x?.component} />
			))}
		</Drawer.Navigator>
	);
}

export default MyDrawer
