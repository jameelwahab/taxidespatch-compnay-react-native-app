import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { colors, icons } from "../../utils"
import { FlatList, StyleSheet, TouchableOpacity, View, Image } from "react-native"
import { Regular } from "../../components/Typography"
import { Row } from "../../UIComponents/FlexViews"
import { IconsBtnWithTitle } from "../../components/Buttons"
import { Description } from "../../components/Typography"
import routes from "../../navigations/routes"


const Driver = ({ navigation }) => {
	return (
		<RootView isInBottomTab>
			<MyHeader
				title="Drivers"
				subTitle={`Driver ${list.length} : ${list.length}`}
				hideBackButton
				showDrawer
			/>
			<FlatList
				data={list}
				ItemSeparatorComponent={<View style={{ height: 10 }} />}
				contentContainerStyle={{ paddingTop: 10, paddingBottom: 50 }}
				KeyExtractor={(_, index) => index.toString()}
				renderItem={({ item }) =>
					<TouchableOpacity
						onPress={() => navigation.navigate(routes.driverDetail, { item })}
						style={__styles.profile_container}>
						<Row alignItems="center" justifyContent="space-between">
							<Row>
								<View style={{}}>
									<Image source={{ uri: item.profile }} style={{ width: 40, height: 40, borderRadius: 40 }} />
								</View>
								<View style={{ marginLeft: 10 }}>
									<Regular fontFamily="B">{item.name}</Regular>
									<Description>{item.car}</Description>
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
		profile: "https://img.freepik.com/free-photo/smart-looking-teacher_53876-23045.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Toyota Corolla"
	},
	{
		name: "Jane Doe",
		profile: "https://img.freepik.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_171337-629.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Honda Civic"
	},
	{
		name: "Michael Johnson",
		profile: "https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Ford Mustang"
	},
	{
		name: "David Goggin",
		profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s",
		car: "Chevrolet Silverado"
	},
	{
		name: "David Brown",
		profile: "https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "BMW 3 Series"
	},
	{
		name: "Sarah Wilson",
		profile: "https://img.freepik.com/free-photo/young-asian-woman-sitting-office-chair-desk-with-laptop-posing-with-clasped-hands_1098-17571.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Mercedes-Benz C-Class"
	},
	{
		name: "Chris Lee",
		profile: "https://img.freepik.com/free-photo/high-angle-business-man-with-glasses_23-2148446242.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Audi A4"
	},
	{
		name: "Ashley Martin",
		profile: "https://img.freepik.com/free-photo/close-up-woman-wearing-glasses_23-2148815602.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Tesla Model 3"
	},
	{
		name: "Daniel Anderson",
		profile: "https://img.freepik.com/free-photo/handsome-happy-bearded-man_74855-2827.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Hyundai Elantra"
	},
	{
		name: "Olivia Thomas",
		profile: "https://img.freepik.com/free-photo/brunette-businesswoman-showing-her-tablet_23-2148142790.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Subaru Outback"
	}
]

export default Driver
