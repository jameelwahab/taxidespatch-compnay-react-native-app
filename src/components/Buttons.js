import { Text, TouchableOpacity } from "react-native"
import { colors } from "../utils"
import { Regular, Title } from "./Typography"
import { Row } from "../UIComponents/FlexViews"

export const MyButton = ({
	fontSize = 15,
	fontType = undefined,
	style,
	outline = false,
	title = "",
	textColor = "white",
	color = undefined,
	subText = undefined,
	radius = 10,
	letterSpacing = 0,
	customView = undefined,
	handlePress = () => { },
}) => {
	return (
		<TouchableOpacity
			onPress={handlePress}
			style={[{
				backgroundColor: !outline ? (!!color ? color : colors.primary) : "white",
				paddingHorizontal: 10,
				// paddingVertical: 5,
				height: 45,
				marginTop: 15,
				borderRadius: radius,
				alignItems: "center",
				justifyContent: "center",
				borderWidth: outline ? 1 : 0,
				borderColor: colors.black2
			}, style]}
		>
			{!!customView ? customView() :
				<Title fontSize={fontSize} type={fontType} color={colors.white} style={{
					letterSpacing
				}} >
					{title}
				</Title>
			}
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

export const IconsBtnWithTitle = (
	{
		icon = undefined,
		handlePress = () => { },
		color = colors.primary,
		style,
		title = undefined,
		radius = 12,
	}
) => {
	return (
		<TouchableOpacity
			onPress={handlePress}
			style={{
				borderRadius: radius,
				backgroundColor: color,
				alignItems: "center",
				justifyContent: "center",
				paddingHorizontal: 20,
				paddingVertical: 10,
				position:"absolute",
				bottom:10,
				right:10,
				...style,
			}}
		>
			<Row alignItems="center">
				{icon()}
				{!!title &&
					<Regular color={colors.white} fontFamily="b" style={{ marginLeft: 5 }} >{title}</Regular>
				}
			</Row>
		</TouchableOpacity>
	)
}


export const formRatioBtn = ({
	title = 'Form',
	list = ["1", "2", "3"],
}) => {

	return <Row>
		<Regular>{title}</Regular>
		<View>
			<Row>
				{list.map((el, index) =>
					<View>
						<Regular>{el}</Regular>
					</View>
				)}
			</Row>
		</View>
	</Row>
} 
