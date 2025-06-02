import { View, StyleSheet, Pressable, Image, Platform, } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { colors, icons } from '../utils';
import { Description, Heading } from './Typography';
import { IconButton } from './Buttons';


const MyHeader = ({
	title = "",
	subTitle = undefined,
	hideBackButton = false,
	customBackPress,
	customTitleView,
	showLogo = false,
	profile = false,
	showDrawer = false,
	style,
}) => {
	const user = "";
	const unreadCount = 2;
	const S3_URL = "";

	const navigation = useNavigation()



	const onBackButtonPress = () => {
		if (!!customBackPress) {
			customBackPress()
		} else {
			navigation.goBack()
		}
	}


	return (
		<View style={[__header.rootView, style]}>
			{profile &&
				<Image source={{ uri: icons.profile2 }} style={{ width: 40, height: 40, marginLeft: 10, borderRadius: 50, }} />
			}
			{showDrawer &&
				<IconButton
					icon={() => icons.menu(colors.icon,22)}
					// color={colors.primary}
					handlePress={() => navigation.openDrawer()} />
			}
			{!hideBackButton &&
				<Pressable onPress={onBackButtonPress} style={__header.leftButtonView}>
					{icons.back(colors.icon, 22)}
				</Pressable>}


			<View style={__header.titleView}>
				{showLogo ?
					<Image
						source={icons.logo1}
						style={{
							width: 70,
							resizeMode: "contain"
						}}
					/> :
					customTitleView ? customTitleView() :
						<View>
							<Heading
								style={{ textTransform: 'capitalize' }}
								color={colors.text}
								numberOfLines={1}>
								{title}
							</Heading>
							{!!subTitle &&
								<Description style={__header.subTitle}>{subTitle}</Description>
							}
						</View>
				}

			</View>

			{/* <View style={__header.RightButtonsView}>
				{!hideNotificaitonIcon &&
					<TouchableOpacity
						onPress={() => navigation.navigate(routes.notification)}
						style={__header.RightButtonView}>
						<View>
							{unreadCount > 0 && icons.notification(colors.black2, 22)}
							<View style={__header.red_dot} />
						</View>
						{unreadCount > 0 ?
							<View style={__header.badge}>
								<Text style={__header.badgeText}> {unreadCount > 99 ? "+99" : unreadCount}</Text>
							</View> : null}
					</TouchableOpacity>}
			</View> */}
		</View>
	)
}

export default MyHeader

const __header = StyleSheet.create({
	rootView: {
		height: Platform.OS == "ios" ? 40 : 45,
		// marginHorizontal: -10,
		flexDirection: "row",
		alignItems: "center",
	},
	subTitle: {
		fontSize: 11,
		// color: colors.lightText2,
		// fontFamily: fonts.medium,
		includeFontPadding: false,
	},

	titleView: {
		flex: 1,
		paddingHorizontal: 10
	},

	leftButtonView: {
		width: 30,
		height: 50,
		alignItems: "center",
		justifyContent: "center",
	},

	RightButtonsView: {
		justifyContent: "flex-end",
		alignItems: "center",
		flexDirection: "row",
	},
	RightButtonView: {
		width: 30,
		height: 50,
		alignItems: "center",
		justifyContent: "center",
	},

	badge: {
		height: 20,
		// width: 20,
		minWidth: 20,
		paddingHorizontal: 2,
		borderRadius: 20 / 2,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.danger,
		position: "absolute",
		top: -5,
		right: -5
	},
	badgeText: {
		fontSize: 10,
		// fontFamily: fonts.medium,
		includeFontPadding: false,
		color: colors.white
	},
	red_dot: {
		width: 6,
		height: 6,
		backgroundColor: colors.danger,
		borderRadius: 50,
		position: 'absolute',
		right: 3,
		top: 0,
		zIndex: 1
	},
})
