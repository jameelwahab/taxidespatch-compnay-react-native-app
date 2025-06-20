import { Pressable, StyleSheet, TouchableOpacity, View, Image } from "react-native"
import RootView from "../../components/RootView"
import { colors, icons } from "../../utils"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular, Title } from "../../components/Typography"
import MyHeader from "../../components/MyHeader"
import { FlatList } from "react-native-gesture-handler"
import { useState } from "react"
import routes from "../../navigations/routes"
import Divider from "../../UIComponents/Divider"
import JobView from "../../MajorComponents/JobView"

const Dashboard = ({ navigation }) => {

	const [jobtab, setJobTab] = useState(0)
	const [drivertab, setDriverTab] = useState(0)


	const statsView = () => {

		const jobs = [
			{
				title: "Live Jobs",
				icon: icons.job,
				val: 5,
			},
			{
				title: "Completed Jobs",
				icon: icons.checkfill,
				val: 20,
			},
		]

		return (
			<View style={{ paddingBottom: 10 }}>

				<View style={{ marginTop: 10, marginHorizontal: 10 }}>
					<Row alignItems="center" justifyContent="space-between">
						{jobs.map((el, index) =>
							<View key={index} style={[
								{
									backgroundColor: index == 0 ? "#A3D3CD" : index == 1 ? "#DCEFAF" : "#E4B4B5",
									flex: 1,
									paddingVertical: 10,
									paddingHorizontal: 10,
									borderRadius: 10,
									marginLeft: index != 0 ? 10 : 0,
								}, __styles.some_shadow
							]}>
								<Row justifyContent="flex-end" alignItems='flex-end' style={{ flex: 1 }}>
									{el.icon(index == 2 ? "#b8474f" : index == 1 ? "#b6db57" : index == 0 ? "#65b3ab" : undefined)}
								</Row>
								<View style={{ marginTop: 0 }}>
									<Heading align="right" fontSize={35} color={colors.black}>{index == 2 ? "£" : ""}{el.val}</Heading>
									<Regular fontFamily="b" fontSize={11} >{el.title}</Regular>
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
			<View style={{ backgroundColor: colors.white, padding: 2, borderRadius: 10, borderWidth: 1, borderColor: colors.primary + '22' }}>
				<Row alignItems="center" justifyContent="center">
					{
						list.map((el, index) =>
							<TouchableOpacity
								onPress={() => setSelected(index)}
								key={index}
								style={{ flex: 1, alignItems: "center", backgroundColor: index == selected ? colors.primary : undefined, paddingVertical: 7, borderRadius: 10 }}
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
			<View style={{ marginHorizontal: 10, marginTop: 5 }}>
				<FlatList
					scrollEnabled={false}
					ListHeaderComponent={<>
						<Heading color={colors.black} style={{ marginBottom: 5 }}>{"Jobs"}</Heading>
						{tabView(["Live Jobs", "Pending"], jobtab, (val) => setJobTab(val))}
						<View style={{ marginBottom: 5 }} />
					</>}
					showsVerticalScrollIndicator={false}
					data={referene}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={({ item, index }) => <JobView item={item} index={index} type="dashboard" />}
				/>
			</View>
		)
	}



	const driverView = (driver) => {

		return (
			<View
				style={__styles.profile_container}>
				<Row alignItems="center">
					<Image source={{ uri: driver.profile }} style={{ width: 30, height: 30, borderRadius: 30 / 2 }} />


					<Flex flex={1} ml={10}>
						<View>
							<Regular color={colors.primary}>{driver.name}</Regular>
							<Row alignItems="center">
								<Regular fontFamily="S" >{driver.car + " "}
								</Regular>
								<Description >({driver.carType})</Description>
							</Row>
						</View>
					</Flex>

					<Row alignItems="center">
						<View style={{ marginRight: 5, height: 10, width: 10, borderRadius: 10 / 2, backgroundColor: driver?.stutusColor }} />
						<Regular color={colors.text} fontFamily='B' >{driver?.stutus}</Regular>
					</Row>


				</Row>


			</View>

		)
	}


	const __renderItem = ({ item, index }) => {
		return (
			<Pressable
				onPress={() => navigation.navigate(routes?.jobDetail)}
				style={__styles.taskView}>
				<Row alignItems="center">
					<Flex flex={1}>
						<Regular color={colors.primary} fontSize={16} fontFamily='S'  >{item?.referene}</Regular>
						<Row alignItems="center">
							<Description fontFamily='M' >{item?.phone}</Description>

							<View style={{ marginLeft: 5, paddingHorizontal: 8, paddingVertical: 1, backgroundColor: statusColors[item?.status]?.bg, borderRadius: 10 }}>
								<Description style={{ textTransform: "capitalize" }} fontFamily='B' color={statusColors[item?.status]?.text} >{item?.status}</Description>
							</View>
						</Row>
					</Flex>
					<Flex>
						<Title color={colors.primary} >£{item?.price}</Title>
					</Flex>
				</Row>



				<Row marginTop={5}>




					<Flex flex={1}>
						<View style={[__styles.chip, { marginLeft: 0 }]} >

							<Row alignItems="center">
								{icons.calendar(colors.primary, 15)}
								<Flex ml={2}>
									<Regular color={colors.primary} fontFamily='B'   >{item?.date}, {item?.time}</Regular>
								</Flex>
							</Row>
						</View>

					</Flex>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}



					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.personWithChild(colors.icons, 15)}
							<Flex ml={2}>
								<Regular color={colors.icons}   >{item?.person}</Regular>
							</Flex>
						</Row>
					</View>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}


					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.totalbags(colors.icons, 15)}
							<Flex ml={2}>
								<Regular color={colors.icons}   >{item?.locations}</Regular>
							</Flex>
						</Row>
					</View>


					{/* <Flex flex={1} alignItems="flex-end">

            <Description underlined color={colors.primary}>View Detail</Description>

          </Flex> */}



				</Row>

				<View style={{ marginHorizontal: 20 }}>
					<Divider bgColor={colors.primary + "22"} style={{ marginHorizontal: 20 }} height={1} mt={10} />
				</View>
				{item.locationsArr.map((x, i) => (
					<Row alignItems="center" marginTop={5} key={i} >
						{icons.location(x?.type == "pickup" ? "#428D4D" : "#D73131", 15)}
						<Flex ml={5}>
							<Regular  >{x?.address}</Regular>
						</Flex>
					</Row>
				))}

				{item?.driver &&
					<>
						{/* <View style={{ marginHorizontal: 20 }}>
							<Divider bgColor={colors.primary + "22"} style={{ marginHorizontal: 20 }} height={1} mt={10} />
						</View> */}

						{driverView(item?.driver)}
					</>}


			</Pressable >
		)
	}

	return (
		<RootView isInBottomTab paddingHorizontal={0}>
			<MyHeader title="Dashboard" hideBackButton />
			<FlatList
				data={[0]}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
					{statsView()}
					{jobsListing()}
				</>}
			/>
		</RootView>
	)
}



const __styles = StyleSheet.create({
	profile_container: {
		backgroundColor: colors.primaryLight,
		padding: 10,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: colors.primary + "22",
		marginTop: 10,
	},

	taskView: {
		backgroundColor: colors.lightBG,
		padding: 10,
		borderWidth: 1,
		borderColor: colors.primary + "22",
		borderRadius: 10,
		marginBottom: 10,
		marginTop: 5
	},
	chip: {
		// borderWidth: 1,
		// borderColor: colors.primary,
		alignSelf: "flex-start",
		borderRadius: 30,
		marginLeft: 15
		// paddingHorizontal: 10,
		// paddingVertical: 2,
		// backgroundColor: colors.primary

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
		status: "pending",
		time: "09:30 PM",
		phone: "+44 12 2324 6723",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "pickup", address: "Scheme 2 Farid Town, Sahiwal, Pakistan" },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		person: 2,
		locations: 2,
		bag: 1,
		price: 80,
	},
	{
		referene: "Rosario Warren",
		date: "Jul 05",
		time: "01:30 PM",
		phone: "+44 10 0294 2048",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		person: 1,
		status: "assigned",
		locations: 5,
		bag: 1,
		price: 150,
		driver: {
			id: 3,
			name: "Michael Johnson",
			profile: "https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
			car: "Ford Mustang",
			carType: "7 Seater",
			number: "+44 7500 112233",
			earned: 20,
			date: "May 29, 09:30PM",
			jobs: 1,
			stutus: "On Job",
			stutusColor: "#A8D14B",
		},
	},

	{
		referene: "Shelly Hernandez",
		date: "Apr 30",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
		status: "live",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		driver: {
			id: 4,
			name: "David Goggin",
			profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s",
			car: "Chevrolet Silverado",
			number: "+44 7500 445566",
			carType: "7 Seater",
			earned: 250,
			date: "May 29, 09:30PM",
			jobs: 10,
			stutus: "Finished",
			stutusColor: "#3B864B",
		},
		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	},

	{
		referene: "Rigoberto Ortega",
		date: "Jun 31",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
		status: "completed",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		driver: {
			id: 5,
			name: "David Brown",
			profile: "https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
			car: "BMW 3 Series",
			number: "+44 7600 778899",
			carType: "Saloon",
			earned: 300,
			date: "May 29, 09:30PM",
			jobs: 2,
			stutus: "Pending",
			stutusColor: "#EBBD46",

		},
		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	},


	{
		referene: "Gerard Fischer",
		date: "Sep 31",
		time: "01:30 AM",
		phone: "+44 23 2238 1039",
		status: "cancelled",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],

		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	}

]

let statusColors = {
	"cancelled": {
		bg: "#DE4841",
		text: "#FFFFFF"
	},
	"pending": {
		bg: "#EBBD46",
		text: "#000000"
	},
	"live": {
		// bg: "#EBBD46",
		bg: "#A8D14B",
		text: "#000000"
	},
	"completed": {
		bg: "#3B864B",
		text: "#FFFFFF"
	},
	"assigned": {
		bg: "#428EDA",
		text: "#FFFFFF"
	}
}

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
