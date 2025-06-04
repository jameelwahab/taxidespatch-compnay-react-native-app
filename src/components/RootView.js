import { View, StatusBar } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../utils';

const RootView = ({
	children,
	noSafeArea = false,
	noStatusBarHeight = false,
	statusColor = "#FFFFFF00",
	backgroundColor = colors.rootBg,
	barStyle = "dark-content",
	isInBottomTab = false,
	style,
	paddingHorizontal = 10
}) => {

	const { top, left, right, bottom } = useSafeAreaInsets();

	return (
		<View
			style={{
				backgroundColor: backgroundColor, flex: 1,
				paddingTop: (!noStatusBarHeight && noSafeArea) ? StatusBar.currentHeight : undefined, ...style
			}}
		>
			<StatusBar translucent backgroundColor={statusColor} barStyle={barStyle} />
			{(noSafeArea) ?
				children :
				<View style={{
					flex: 1,
					paddingTop: top,
					paddingLeft: left,
					paddingRight: right,
					paddingBottom: isInBottomTab ? undefined : bottom,
				}}>
					<View style={{ flex: 1, paddingHorizontal: paddingHorizontal }}>
						{children}
					</View>
				</View>}
		</View>
	)
}

export default RootView
