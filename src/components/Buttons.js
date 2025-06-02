import { Text, TouchableOpacity } from "react-native"
import { colors } from "../utils"
import { Title } from "./Typography"

export const MyButton = ({
	fontSize = 13,
	fontType = undefined,
	style,
	outline = false,
	title = "",
	textColor = "white",
	color = undefined,
	subText = undefined,
	radius = 5,
	letterSpacing = 0,
	handlePress = () => { },
}) => {
	return (
		<TouchableOpacity
			onPress={handlePress}
			style={[{
				backgroundColor: !outline ? (!!color ? color : colors.primary) : "white",
				paddingHorizontal: 10,
				// paddingVertical: 5,
				height: 40,
				marginTop: 15,
				borderRadius: radius,
				alignItems: "center",
				justifyContent: "center",
				borderWidth: outline ? 1 : 0,
				borderColor: colors.black2
			}, style]}
		>
			<Title fontSize={fontSize} type={fontType} color={colors.white} style={{
				letterSpacing
			}} >
				{title}
			</Title>
		</TouchableOpacity>
	)
}


export const IconButton = ({
	icon = undefined,
	handlePress = () => { },
	color = "white",
	style,
	size = 30,
	radius = 50,
}) => {
	if (icon == undefined) return null;
	return (
		<TouchableOpacity
			onPress={handlePress}
			style={{
				borderRadius: radius,
				width: size,
				height: size,
				backgroundColor: color,
				alignItems: "center",
				justifyContent: "center",
				...style,
			}}
		>
			{icon()}
		</TouchableOpacity>
	)
}
