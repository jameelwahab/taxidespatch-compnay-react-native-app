import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { colors, icons } from "../../utils"
import { FlatList, StyleSheet, TouchableOpacity, View, Image } from "react-native"
import { Regular, Title } from "../../components/Typography"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { IconsBtnWithTitle } from "../../components/Buttons"
import { Description } from "../../components/Typography"
import routes from "../../navigations/routes"
import { useEffect, useRef, useState } from "react"
import { DRIVERS_LIST } from "../../DAL"
import MyLoader from "../../components/MyLoader"
import { showErrorToast } from "../../functions/showToast"
import EmptyView from "../../components/EmptyView"
import MyImage from "../../components/MyImage"


const Driver = ({ navigation }) => {
	const pagingRef = useRef({ canLoadMore: true, page: 0 });
	const [loaders, setLoaders] = useState({ overall: false, pagination: false, refresh: false });
	const [drivers, setDrivers] = useState([]);


	const disableLoader = () => {
		setLoaders({ overall: false, pagination: false, refresh: false })
	}

	const getDriversListFromServer = async () => {
		const res = await DRIVERS_LIST({ navigation, page: pagingRef.current.page, searchText: "" })
		if (res.code == 200) {
			let count = pagingRef.current.page == 0 ? res?.drivers.length : (res?.drivers.length + drivers.length)
			if (count < res?.total_count) {
				pagingRef.current.page++;
				pagingRef.current.canLoadMore = true
			} else {
				pagingRef.current.canLoadMore = false
			}
			setDrivers(res.drivers)
			disableLoader()
		} else {
			showErrorToast(res.message)
		}

	}

	useEffect(() => {
		setLoaders({ ...loaders, overall: true })
		getDriversListFromServer()
	}, [])


	const __renderItem = ({ item, index }) => {
		return (<View style={{
			flex: 1 / 2,
			marginLeft: index % 2 == 0 ? 5 : 5,
			marginRight: index % 2 != 0 ? 5 : 5,
		}} >
			<TouchableOpacity
				onPress={() => navigation.navigate(routes.driverDetail, { item })}
				style={__styles.profile_container}>
				<View style={{ position: "absolute", right: 10, top: 10 }}>
					<Flex alignItems="flex-end" >
						{icons.right(undefined, 12)}
					</Flex>
				</View>
				<Flex alignItems="center">
					<View>
						<MyImage source={{ uri: item.image }} style={{ width: 50, height: 50, borderRadius: 50 / 2 }} />
					</View>
					<Flex alignItems="center" mt={10}>
						<Regular fontFamily="B" color={colors.primary}>{item.first_name + " " + item.last_name}</Regular>
						<Description>{item?.contact_number}</Description>
						<Description fontFamily="b">{item.vehicle_id?.make + " " + item.vehicle_id?.model + " " + item.vehicle_id?.variant}</Description>
					</Flex>





				</Flex>
				{/* <Flex mt={10} alignItems="flex-end" >
					<Row alignItems="center">
						<Description  color={colors.text}>View Detail</Description>
						{icons.right(colors.text,15)}
					</Row>
				</Flex> */}

			</TouchableOpacity>
		</View>)
	}


	return (
		<RootView isInBottomTab paddingHorizontal={0}>
			<MyHeader
				title="Drivers"
				hideBackButton
				showDrawer
			/>
			<Flex flex={1}>
				<FlatList
					data={drivers}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					numColumns={2}
					style={{ marginHorizontal: 5, paddingTop: 10 }}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={{ paddingBottom: 60 }}
					KeyExtractor={(item, index) => item?._id}
					renderItem={__renderItem}
					ListEmptyComponent={!loaders?.overall && <EmptyView />}
				/>
			</Flex>

			<IconsBtnWithTitle
				handlePress={() =>
					navigation.navigate(routes.addEditDriver, { type: "add" })
				}
				icon={() => icons.plus(colors.white)}
				color={colors.secondary}
				// style={{ position: "absolute", bottom: 20, right: 20 }}
				title="Add Driver"
			/>

			<MyLoader enable={loaders.overall} />
		</RootView>
	)
}

const __styles = StyleSheet.create({
	profile_container: {
		// backgroundColor: "#F3DD69",
		backgroundColor: colors.lightBG,
		padding: 10,
		// marginHorizontal: 10,

		borderRadius: 10,
		borderWidth: 1,
		borderColor: colors.primary + "22"
		// shadowColor: "#000",
		// // backgroundColor: colors.white,
		// shadowOffset: {
		// 	width: 0,
		// 	height: 1,
		// },
		// shadowOpacity: 0.22,
		// shadowRadius: 2.22,
		// // marginHorizontal: 2,

		// elevation: 3,

		// marginTop: 15
		// marginTop: 5
	},

})

const list = [
	{
		name: "John Smith",
		profile: "https://img.freepik.com/free-photo/smart-looking-teacher_53876-23045.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Toyota Corolla",
		number: "+44 7400 123456",
		earned: 80,
		date: "May 29, 09:30PM",
		jobs: 5,
	},
	{
		name: "Jane Doe",
		profile: "https://img.freepik.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_171337-629.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Honda Civic",
		number: "+44 7400 654321",
		earned: 150,
		date: "May 29, 09:30PM",
		jobs: 2,

	},
	{
		name: "Michael Johnson",
		profile: "https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Ford Mustang",
		number: "+44 7500 112233",
		earned: 20,
		date: "May 29, 09:30PM",
		jobs: 1,

	},
	{
		name: "David Goggin",
		profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s",
		car: "Chevrolet Silverado",
		number: "+44 7500 445566",
		earned: 250,
		date: "May 29, 09:30PM",
		jobs: 10,
	},
	{
		name: "David Brown",
		profile: "https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "BMW 3 Series",
		number: "+44 7600 778899",
		earned: 300,
		date: "May 29, 09:30PM",
		jobs: 2,

	},
	{
		name: "Sarah Wilson",
		profile: "https://img.freepik.com/free-photo/young-asian-woman-sitting-office-chair-desk-with-laptop-posing-with-clasped-hands_1098-17571.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Mercedes-Benz C-Class",
		number: "+44 7700 998877",
		earned: 50,
		date: "May 29, 09:30PM",
		jobs: 6,

	},
	{
		name: "Chris Lee",
		profile: "https://img.freepik.com/free-photo/high-angle-business-man-with-glasses_23-2148446242.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Audi A4",
		number: "+44 7700 556677",
		earned: 120,
		date: "May 29, 09:30PM",
		jobs: 9,

	},
	{
		name: "Ashley Martin",
		profile: "https://img.freepik.com/free-photo/close-up-woman-wearing-glasses_23-2148815602.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Tesla Model 3",
		number: "+44 7800 334455",
		earned: 50,
		date: "May 29, 09:30PM",
		jobs: 7,

	},
	{
		name: "Daniel Anderson",
		profile: "https://img.freepik.com/free-photo/handsome-happy-bearded-man_74855-2827.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Hyundai Elantra",
		number: "+44 7800 667788",
		earned: 80,
		date: "May 29, 09:30PM",
		jobs: 1,

	},
	{
		name: "Olivia Thomas",
		profile: "https://img.freepik.com/free-photo/brunette-businesswoman-showing-her-tablet_23-2148142790.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Subaru Outback",
		number: "+44 7900 990011",
		earned: 300,
		date: "May 29, 09:30PM",
		jobs: 6,

	}
]

export default Driver
