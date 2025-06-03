import { NavigationContainer } from '@react-navigation/native';
import MainStack from './src/navigations';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => {
	return (
		<GestureHandlerRootView>
			<NavigationContainer>
				<MainStack />
			</NavigationContainer>
		</GestureHandlerRootView>
	);
}

export default App
