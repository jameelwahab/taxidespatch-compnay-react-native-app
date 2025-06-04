import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { TouchableOpacity, View } from "react-native"
import { colors, icons } from "../../utils"
import MyInputs from "../../components/MyInputs"
import { useState } from "react"
import { IconButton } from "../../components/Buttons"

const Chats = () => {
	const [txt, setTxt] = useState("")

	const searchView = () => {
		return (
			<View>
				<MyInputs
					value={txt}
					handleChange={(text) => setTxt(text)}
					placeholder="Search"
					rightIcon={() =>
						<TouchableOpacity onPress={() => setTxt("")}>
							{icons.search()}
						</TouchableOpacity>
					}
				/>
			</View>
		)
	}

	const newChatBtn = () => {
		return (
			<IconButton
				icon={() => icons.plus(colors.white, 22)}
				color={colors.primary}
				size={40}
				radius={10}
				style={{ position: "absolute", bottom: 25, right: 20 }}
			/>
		)
	}

	return (
		<RootView>
			<MyHeader title="Chats" />
			{searchView()}
			{newChatBtn()}
		</RootView>
	)
}

export default Chats
