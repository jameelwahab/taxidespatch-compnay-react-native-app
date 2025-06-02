import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { icons } from "../../utils"
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native"
import { Heading, Regular } from "../../components/Typography"


const Driver = () => {
	return (
		<RootView style={{ paddingHorizontal: 10 }}>
			<MyHeader title="Drivers" hideBackButton showDrawer />
			<FlatList
				style={{ paddingTop: 10 }}
				data={[...Array(10)]}
				KeyExtractor={(_, index) => index.toString()}
				renderItem={() =>
					<TouchableOpacity style={__styles.profile_container}>
						<Heading>{list[0].name}</Heading>
					</TouchableOpacity>
				}
			/>
		</RootView>
	)
}

const __styles = StyleSheet.create({
	profile_container: {
	}
})

const list = [
	{
		name: "John Smith",
		profile: icons.john,
		email: "johnsmith@gmail.com"
	}
]

export default Driver
