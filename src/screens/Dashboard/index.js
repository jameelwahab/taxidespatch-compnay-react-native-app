import { Pressable, StyleSheet, TouchableOpacity, View, Image } from "react-native"
import RootView from "../../components/RootView"
import { colors, icons } from "../../utils"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular, Title } from "../../components/Typography"
import MyHeader from "../../components/MyHeader"
import { FlatList } from "react-native-gesture-handler"
import { useState } from "react"
import routes from "../../navigations/routes"

const Dashboard = ({ navigation }) => {

	const [jobtab, setJobTab] = useState(0)
	const [drivertab, setDriverTab] = useState(0)


	const statsView = () => {

		const jobs = [
			{
				title: "Completed Jobs",
				icon: icons.checkfill,
				val: 20,
			},
			{
				title: "Total Earning",
				icon: icons.money,
				val: 350,
			},
		]

		return (
			<View style={{ marginTop: 0 }}>

				<View style={{ marginTop: 10, marginHorizontal: 10 }}>
					<Row alignItems="center" justifyContent="space-between">
						{jobs.map((el, index) =>
							<View key={index} style={[
								{
									backgroundColor: index == 0 ? colors.tomato : colors.primary,
									flex: 1,
									paddingVertical: 20,
									paddingHorizontal: 15,
									borderRadius: 10,
									marginRight: index == 0 ? 10 : 0,
								}, __styles.some_shadow
							]}>
								<Row justifyContent="space-between" style={{ flex: 1 }}>
									<Heading align="right" fontSize={35} color={colors.white}>{index == 1 ? "£" : ""}{el.val}</Heading>
									{el.icon(colors.white + '90')}
								</Row>
								<View style={{ marginTop: 10 }}>
									<Regular fontSize={14} fontFamily="b" color={colors.white} >{el.title}</Regular>
								</View>
							</View>
						)}
					</Row>

				</View>

			</View>
		)
	}

	const tabView = (list, selected, setSelected) => {
		if (list.length == 0) return null
		return (
			<View style={{ backgroundColor: colors.lightBG, padding: 7, borderRadius: 50 }}>
				<Row alignItems="center" justifyContent="center">
					{
						list.map((el, index) =>
							<TouchableOpacity
								onPress={() => setSelected(index)}
								key={index}
								style={{ flex: 1, alignItems: "center", backgroundColor: index == selected ? colors.primary : undefined, paddingVertical: 10, borderRadius: 50 }}
							>
								<Regular fontSize={14} fontFamily="b" color={index == selected ? colors.white : undefined} >{el}</Regular>
							</TouchableOpacity>
						)
					}
				</Row>
			</View>
		)
	}

	const jobsListing = () => {
		return (
			<View style={{ marginHorizontal: 10, marginTop: 15 }}>
				<FlatList
					scrollEnabled={false}
					ListHeaderComponent={<>
						<Heading color={colors.black} style={{ marginBottom: 5 }}>{"Jobs"}</Heading>
						{tabView(["In progress", "Pending"], jobtab, (val) => setJobTab(val))}
						<View style={{ marginBottom: 5 }} />
					</>}
					data={referene}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>
			</View>
		)
	}


	const driverListing = () => {
		return (
			<View style={{ marginTop: 15, }}>

				<FlatList
					scrollEnabled={false}
					data={drivertab == 0 ? list.filter(el => el.onJob == true && el) : list.filter(el => el.onJob == false && el)}
					ListHeaderComponent={
						<View style={{ marginHorizontal: 0 }}>
							<Heading color={colors.black} style={{ marginBottom: 5 }}>{"Drivers"}</Heading>
							{tabView(["On job", "Vacant"], drivertab, (val) => setDriverTab(val))}
							<View style={{ marginBottom: 15 }} />
						</View>
					}
					numColumns={2}
					style={{ paddingTop: 2, paddingHorizontal: 10, }}
					showsVerticalScrollIndicator={false}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={({ item, index }) =>
						<View style={{
							flex: 1 / 2,
							marginLeft: (index + 1) % 2 == 0 ? 5 : 0,
							marginRight: index % 2 != 0 ? 5 : 5,
							marginBottom: 10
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
										<Image source={{ uri: item.profile }} style={{ width: 50, height: 50, borderRadius: 50 / 2 }} />
									</View>
									<Flex alignItems="center" mt={10}>
										<Regular fontFamily="B" color={colors.primary}>{item.name}</Regular>
										<Description>{item?.number}</Description>
										<Description fontFamily="b">{item.car}</Description>
									</Flex>


								</Flex>

							</TouchableOpacity>
						</View>
					}
				/>



			</View>
		)
	}


	const __renderItem = ({ item, index }) => {
		return (
			<Pressable
				key={index}
				style={__styles.taskView}>
				<Row alignItems="center">
					<Flex flex={1}>
						<Regular color={colors.primary} fontSize={16} fontFamily='S'  >{item?.referene}</Regular>
						<Description>{item?.phone}</Description>
					</Flex>
					<Flex>
						<Title color={colors.primary} >£{item?.price}</Title>
					</Flex>
				</Row>

				<Row marginTop={10}>




					<View style={__styles.chip} >

						<Row alignItems="center">
							{icons.calendar(colors.icons, 12)}
							<Flex ml={2}>
								<Description color={colors.icons}   >{item?.date}, {item?.time}</Description>
							</Flex>
						</Row>
					</View>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}



					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.person(colors.icons, 12)}
							<Flex ml={2}>
								<Description color={colors.icons}   >{item?.person}</Description>
							</Flex>
						</Row>
					</View>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}


					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.location(colors.icons, 12)}
							<Flex ml={2}>
								<Description color={colors.icons}   >{item?.locations}</Description>
							</Flex>
						</Row>
					</View>


					<Flex flex={1} alignItems="flex-end">

						<Description underlined color={colors.primary}>View Detail</Description>

					</Flex>

				</Row>
			</Pressable >
		)
	}


	return (
		<RootView isInBottomTab paddingHorizontal={0}>
			<FlatList
				data={[0]}
				ListHeaderComponent={<MyHeader title="Dashboard" hideBackButton />}
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
					{statsView()}
					{jobsListing()}
					{driverListing()}
				</>}
			/>
		</RootView>
	)
}



const __styles = StyleSheet.create({
	profile_container: {
		backgroundColor: colors.lightBG,
		padding: 10,
		borderRadius: 10,
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.22,
		shadowRadius: 2.22,
		elevation: 3,
	},

	taskView: {
		backgroundColor: colors.lightBG,
		padding: 10,
		marginBottom: 10,

		borderRadius: 10,
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.22,
		shadowRadius: 2.22,

		elevation: 3,

		marginTop: 5
	},
	chip: {
		alignSelf: "flex-start",
		borderRadius: 30,
		marginRight: 15
	},
	some_shadow: {
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.22,
		shadowRadius: 2.22,

		elevation: 3,

	}
})


const referene = [
	{
		referene: "Liam Carter",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 12 2324 6723",
		person: 2,
		locations: 2,
		bag: 1,
		price: 80
	},
	{
		referene: "Ava Thompson",
		date: "Feb 05",
		time: "01:30 PM",
		phone: "+44 10 0294 2048",
		person: 1,
		locations: 5,
		bag: 1,
		price: 150
	},
	{
		referene: "Samir Taylor",
		date: "May 30",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	}
]


const list = [
	{
		name: "John Smith",
		profile: "https://img.freepik.com/free-photo/smart-looking-teacher_53876-23045.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Toyota Corolla",
		number: "+44 7400 123456",
		earned: 80,
		date: "May 29, 09:30PM",
		jobs: 5,
		onJob: false,
	},
	{
		name: "Jane Doe",
		profile: "https://img.freepik.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_171337-629.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Honda Civic",
		number: "+44 7400 654321",
		earned: 150,
		date: "May 29, 09:30PM",
		jobs: 2,
		onJob: true,

	},
	{
		name: "Michael Johnson",
		profile: "https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Ford Mustang",
		number: "+44 7500 112233",
		earned: 20,
		date: "May 29, 09:30PM",
		jobs: 1,
		onJob: false,

	},
	{
		name: "David Goggin",
		profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s",
		car: "Chevrolet Silverado",
		number: "+44 7500 445566",
		earned: 250,
		date: "May 29, 09:30PM",
		jobs: 10,
		onJob: true,
	},
	{
		name: "David Brown",
		profile: "https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "BMW 3 Series",
		number: "+44 7600 778899",
		earned: 300,
		date: "May 29, 09:30PM",
		jobs: 2,

		onJob: false,
	},
	{
		name: "Sarah Wilson",
		profile: "https://img.freepik.com/free-photo/young-asian-woman-sitting-office-chair-desk-with-laptop-posing-with-clasped-hands_1098-17571.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Mercedes-Benz C-Class",
		number: "+44 7700 998877",
		earned: 50,
		date: "May 29, 09:30PM",
		jobs: 6,
		onJob: true,

	},
	{
		name: "Chris Lee",
		profile: "https://img.freepik.com/free-photo/high-angle-business-man-with-glasses_23-2148446242.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Audi A4",
		number: "+44 7700 556677",
		earned: 120,
		date: "May 29, 09:30PM",
		jobs: 9,
		onJob: false,

	},
	{
		name: "Ashley Martin",
		profile: "https://img.freepik.com/free-photo/close-up-woman-wearing-glasses_23-2148815602.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Tesla Model 3",
		number: "+44 7800 334455",
		earned: 50,
		date: "May 29, 09:30PM",
		jobs: 7,
		onJob: true,

	},
	{
		name: "Daniel Anderson",
		profile: "https://img.freepik.com/free-photo/handsome-happy-bearded-man_74855-2827.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Hyundai Elantra",
		number: "+44 7800 667788",
		earned: 80,
		date: "May 29, 09:30PM",
		jobs: 1,
		onJob: false,

	},
	{
		name: "Olivia Thomas",
		profile: "https://img.freepik.com/free-photo/brunette-businesswoman-showing-her-tablet_23-2148142790.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
		car: "Subaru Outback",
		number: "+44 7900 990011",
		earned: 300,
		date: "May 29, 09:30PM",
		jobs: 6,
		onJob: true,

	}
]

export default Dashboard
