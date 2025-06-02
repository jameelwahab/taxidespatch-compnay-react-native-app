import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { colors, icons } from "../../utils"
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native"
import { Regular } from "../../components/Typography"
import { Row } from "../../UIComponents/FlexViews"
import { IconsBtnWithTitle } from "../../components/Buttons"
import { Description } from "../../components/Typography"
import routes from "../../navigations/routes"


const Driver = ({ navigation }) => {
	return (
		<RootView>
			<MyHeader
				title="Drivers"
				subTitle="Driver 10 : 10"
				hideBackButton
				showDrawer
				style={{ paddingHorizontal: 10 }}
			/>
			<FlatList
				data={[...Array(10)]}
				ItemSeparatorComponent={<View style={{ height: 10 }} />}
				contentContainerStyle={{ paddingTop: 10, paddingBottom: 50 }}
				KeyExtractor={(_, index) => index.toString()}
				renderItem={() =>
					<TouchableOpacity style={__styles.profile_container}>
						<Row alignItems="center" justifyContent="space-between">
							<Row>
								<View style={{}}>
									{list[0].profile(undefined, 40)}
								</View>
								<View style={{ marginLeft: 10 }}>
									<Regular>{list[0].name}</Regular>
									<Description>{list[0].email}</Description>
								</View>
							</Row>
							{icons.right()}
						</Row>
					</TouchableOpacity>
				}
			/>
			<IconsBtnWithTitle
				handlePress={() =>
					navigation.navigate(routes.addEditDriver, { type: "add" })
				}
				icon={() => icons.plus(colors.white)}
				color={colors.primary}
				// style={{ position: "absolute", bottom: 20, right: 20 }}
				title="Add Driver"
			/>
		</RootView>
	)
}

const __styles = StyleSheet.create({
	profile_container: {
		backgroundColor: colors.lightBG,
		padding: 10,
		borderRadius: 5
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
