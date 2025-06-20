import { View, Text, FlatList, Pressable, Image } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { IconsBtnWithTitle } from '../../../components/Buttons'
import routes from '../../../navigations/routes'
import { colors, icons } from '../../../utils'
import { __styles } from './__styles'
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import Divider from '../../../UIComponents/Divider'
import JobView from '../../../MajorComponents/JobView'

const JobList = ({ navigation }) => {
	const [selectedTab, setSelectedTab] = useState(0)
	const tab_ref = useRef(null)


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
						<View style={{marginRight:5, height: 10, width: 10, borderRadius: 10 / 2, backgroundColor: driver?.stutusColor }} />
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
							{selectedTab == 0 &&
								<View style={{ marginLeft: 5, paddingHorizontal: 8, paddingVertical: 1, backgroundColor: statusColors[item?.status]?.bg, borderRadius: 10 }}>
									<Description style={{ textTransform: "capitalize" }} fontFamily='B' color={statusColors[item?.status]?.text} >{item?.status}</Description>
								</View>}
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
					<Row alignItems="center" marginTop={5} >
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

	const tabsViews = () => {
		const tabs = ["All", "Pending", "Assigned", "Live", "Completed", "Cancelled"];
		return (
			<FlatList
				data={tabs}
				style={{
					maxHeight: 45,
					overflow: 'hidden',
					marginVertical: 10,
					backgroundColor: colors.white,
					marginHorizontal: 10,
					borderRadius: 5,
					paddingVertical: 5,
					borderWidth: 1,
					borderColor: colors.primary + "22",
				}}
				ref={tab_ref}
				KeyExtractor={(_, index) => index.toString()}
				horizontal
				contentContainerStyle={{ paddingHorizontal: 5 }}
				showsHorizontalScrollIndicator={false}
				renderItem={({ item, index }) =>
					<Pressable
						onPress={() => {
							tab_ref?.current?.scrollToIndex({
								index: index,
								animated: true,
								viewPosition: 0.5
							})
							setSelectedTab(index)
						}}
						style={{
							borderRadius: 7,
							paddingHorizontal: 20,
							justifyContent:"center",
							alignItems: "center",
							backgroundColor: index == selectedTab ? colors.primary : undefined,
						}}>
						<Regular
							fontFamily="b"
							color={index == selectedTab ? colors.white : undefined}
						>
							{item}
						</Regular>

					</Pressable>
				}
			/>
		)
	}

	return (
		<RootView isInBottomTab paddingHorizontal={0} >
			<MyHeader showDrawer hideBackButton title='Jobs' />
			{tabsViews()}
			<Flex flex={1} ph={10}>
				<Flex flex={1}>
					<FlatList
						data={referene}
						renderItem={({item,index})=> <JobView item={item} index={index} type={selectedTab}/>}
						showsVerticalScrollIndicator={false}
						contentContainerStyle={{ paddingBottom: 50 }}
					/>

				</Flex>



				<IconsBtnWithTitle
					handlePress={() => navigation.navigate(routes?.addJob, { type: "add" })}
					icon={() => icons.plus(colors.white)}
					title="Add Job"
				/>
			</Flex>
		</RootView>
	)
}

export default JobList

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
			stutusColor:"#A8D14B",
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
			stutusColor:"#3B864B",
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
			stutusColor:"#EBBD46",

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