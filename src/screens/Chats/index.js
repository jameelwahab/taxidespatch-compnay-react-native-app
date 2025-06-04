import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { TouchableOpacity, TouchableHighlight, View, FlatList, Pressable, Image } from "react-native"
import { colors, icons } from "../../utils"
import MyInputs from "../../components/MyInputs"
import { useState } from "react"
import { IconButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular } from "../../components/Typography"

const Chats = () => {
	const [txt, setTxt] = useState("")

	const searchView = () => {
		return (
			<View style={{ paddingBottom: 5 }}>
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
				style={{ position: "absolute", bottom: 25, right: 20, zIndex: 1 }}
			/>
		)
	}

	const chatUsers = () => {
		return (
			<View>
				<FlatList
					data={[...Array(15)]}
					contentContainerStyle={{ paddingTop: 10, paddingBottom: 50 }}
					style={{ marginHorizontal: -10 }}
					renderItem={({ item, index }) =>
						<TouchableHighlight
							underlayColor={colors.lightBG}
							onPress={() => null}
							style={{ paddingHorizontal: 10, paddingVertical: 15, borderRadius: 5, }}>
							<Row alignItems="center">
								<View>
									<Image source={{ uri: "https://i.redd.it/lg7d9d1q0bq51.jpg" }} style={{ width: 40, height: 40, borderRadius: 50 }} />
								</View>
								<View style={{ paddingHorizontal: 7, flex: 1, }}>
									<Row alignItems="center" justifyContent="space-between">
										<Heading fontSize={16} color={colors.black} >Skipper</Heading>
										<Description>{"10:12pm"}</Description>
									</Row>
									<Row alignItems="center">
										{(index + 1) % 2 == 0 ? icons.check(undefined, 12) : icons.checkMark(colors.primary, 13)}
										<Regular
											numberOfLines={1}
											style={{ marginLeft: 3, }}
										>
											{"Reeps are allowed to enter the cercus if the reeps are happens to be the owner of the cercus. Riddle me on that!"}
										</Regular>
									</Row>
								</View>
							</Row>
						</TouchableHighlight>
					}
				/>
			</View>
		)
	}

	return (
		<RootView>
			<MyHeader title="Chats" />
			{searchView()}
			{chatUsers()}
			{newChatBtn()}
		</RootView>
	)
}

export default Chats
