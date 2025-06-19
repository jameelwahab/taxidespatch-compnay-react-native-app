import { View, Text, TouchableOpacity, Image, Pressable, Alert, ScrollView, StyleSheet, ImageBackground, Linking } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import StatView from '../../../components/StatView'
import { __styles } from './__styles'
import { colors, icons } from '../../../utils'
import { IconButton, IconsBtnWithTitle, MyButton } from '../../../components/Buttons'
import OptionModal from '../../../components/OptionModal'
import routes from '../../../navigations/routes'

const JobDetail = ({ navigation, route }) => {
	const ref_options = useRef()
	const [driver, setDriver] = useState(undefined)

	const alphabets = [
		'A', 'B', 'C', 'D', 'E', 'F', 'G',
		'H', 'I', 'J', 'K', 'L', 'M', 'N',
		'O', 'P', 'Q', 'R', 'S', 'T', 'U',
		'V', 'W', 'X', 'Y', 'Z'
	]

	const onSelect = (item) => {
		const { value } = item;
		ref_options?.current?.closeModal();
		setTimeout(() => {
			if (value == 'edit') {
				navigation.navigate(routes?.addJob)
			} else if (value == 'delete') {
				Alert.alert("Delete", "Are you sure you want to delet this job", [
					{ text: "Yes", onPress: () => navigation.goBack() },
					{ text: "No" },
				])

			}

		}, 400);
	}

	useEffect(() => {
		if (!!route?.params?.driver) setDriver(route?.params?.driver)
	}, [route])


	const detailView = (icon, title, value) => {
		return (

			<Row marginTop={10} alignItems="center">
				{/* <View style={{height:20,width:20,backgroundColor:colors.secondary,alignItems:"center",justifyContent:"center",borderRadius:20/2}} >
				{icon(colors.white,12)}
				</View> */}
				<Flex mt={0} ml={0}  >
					<Regular fontSize={12} fontFamily="B" >{title}</Regular>
					<Description fontSize={12} >{value}</Description>
				</Flex>
			</Row>



		)
	}

	const routeView = (item, index,) => {
		return (
			<View style={{ width: 20, marginLeft: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0) ? colors.white : colors.icons, flex: 1 }} />
				<View style={{ width: 20, height: 20, backgroundColor: item?.type == "pickup" ? "#428D4D" : "#D73131", borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
					<Regular fontSize={13} color={colors.white} fontFamily='B' >{alphabets[index]}</Regular>
				</View>
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1)) ? colors.white : colors.icons, flex: 1 }} />
			</View>
		)
	}

	const driverView = () => {

		return (
			<View
				style={__styles.profile_container}>
				<Row alignItems="center">
					<Image source={{ uri: driver.profile }} style={{ width: 50, height: 50, borderRadius: 50 / 2 }} />


					<Flex flex={1} ml={10}>
						<TouchableOpacity

							onPress={() => navigation.navigate(routes?.driverDetail, { item: driver, edit: false })}
						>
							<Title color={colors.primary}>{driver.name}</Title>
							<Row alignItems="center">
								<Regular fontFamily="S" >{driver.car + " "}
								</Regular>
								<Description >({driver.carType})</Description>
							</Row>
						</TouchableOpacity>
					</Flex>

					{/* <TouchableOpacity style={{alignSelf:"flex-end" }}> */}
					<View style={{ justifyContent: "center" }}>

						<IconsBtnWithTitle
							style={{ marginTop: 0, paddingVertical: 8, paddingHorizontal: 10 }}
							noShadow
							nofloating
							icon={() => icons.change(colors.white, 15)}
							handlePress={() => navigation.navigate(routes?.selectDriver, { driver })}
							title={"Change"}
						/>
					</View>
					{/* <Row>
							{icons.change()}
							<Title>Change</Title>
						</Row>
					</TouchableOpacity> */}
				</Row>


			</View>

		)
	}

	const jobStatus = () => {
		return (
			<Flex mt={10}>
				<Regular fontSize={12} fontFamily="B" >{"Status"}</Regular>
				<View style={{ alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 1, backgroundColor: statusColors["live"]?.bg, borderRadius: 10 }}>
					<Description style={{ textTransform: "capitalize" }} fontFamily='B' color={statusColors["live"]?.text} >{"Live"}</Description>
				</View>
			</Flex>
		)
	}

	const openMap = () => {
		let lat = 30.663292;
		let lng = 73.0959501;
		let label = "en";
		const scheme = Platform.select({
			ios: `maps://?q=${label}&ll=${lat},${lng}`,
			android: `geo:${lat},${lng}?q=${lat},${lng}(${label})`,
		});

		if (scheme) {
			Linking.openURL(scheme).catch(err =>
				console.error('Error opening map: ', err),
			);
		}

	}

	const trackView = () => {
		return (
			<Flex mt={10} ph={10}>
				<Row alignItems="center" justifyContent="space-between">
					<Title>{"Driver Status"}</Title>
				</Row>

				<View style={[__styles.profile_container, { marginTop: 5 }]}>
					<Row >
						<Flex flex={0.3}>
							<Regular fontFamily='B' >May 29</Regular>
							<Regular>12:00 PM</Regular>
						</Flex>
						<Flex flex={0.7}>
							<Row>
								<View style={{ marginTop: 2 }}>
									{icons.location(colors.dropPointer, 16)}
								</View>
								<Flex flex={1}>
									<Regular fontFamily='B'>Heading to Drop</Regular>
									<Regular>Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan</Regular>
								</Flex>
							</Row>
						</Flex>
					</Row>
				</View>

				<Flex alignItems="flex-end">
					<TouchableOpacity
						onPress={() => navigation.navigate(routes?.tracking)}
						style={{ padding: 5 }}>
						<Regular
							color={colors.primary}
							fontFamily='B'
							underlined
						>View all history</Regular>
					</TouchableOpacity>
				</Flex>

				<Row marginTop={15} alignItems="center" justifyContent="space-between">
					<Title>{"Driver's Location"}</Title>
				</Row>

				<Pressable
					onPress={() => openMap()}
					style={{ marginTop: 5, height: 120, borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: colors.primary + "22" }}>
					<ImageBackground
						source={require("../../../assets/temp/map.png")}
						style={{ height: "100%", width: "100%" }}
					>
						<View style={{ alignItems: "center", justifyContent: "center", position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
							{icons.location(colors.tomato, 32)}
						</View>
						<View style={{ position: "absolute", left: 5, bottom: 5 }}>
							<Image
								source={require("../../../assets/temp/google.png")}
								style={{ height: 20, width: 60 }}
							/>
						</View>

					</ImageBackground>
				</Pressable>


			</Flex>

		)
	}
	return (
		<RootView paddingHorizontal={0}>
			<Flex ph={10}>
				<MyHeader title='Job Overview'
				 rightIcon={() => icons.threeDots(colors.white, 13)}
					rightIconOnPress={() => ref_options?.current?.openModal(optionList)}
				/>
			</Flex>
			<Flex flex={1} >
				<ScrollView showsVerticalScrollIndicator={false}>

					{!!driver && trackView()}

					<Flex mt={15} ph={10}>

						<Row alignItems="center" justifyContent="space-between">
							<Title style={{ marginBottom: !!driver ? 5 : 0 }}>{!!driver ? "Assigned Driver" : "Assign Driver"}</Title>
						</Row>

						{!!driver ? driverView() :
							<Flex>
								<View style={{ paddingHorizontal: 10 }}>
									<Pressable
										onPress={() => navigation.navigate(routes?.selectDriver)}
										style={__styles.addView}>
										{icons.plus(colors.white)}
										<Title color={colors.white} >{"Select Driver"}</Title>
									</Pressable>
								</View>
							</Flex>
						}
					</Flex>

					{/* <Title>{"Ava Thompson"}</Title> */}

					<Flex ml={10} mt={15}>
						<Title>{"Job Information"}</Title>
					</Flex>

					<View style={__styles.taskView}>
						<Title fontSize={20} >{"Ava Thompson"}</Title>
						<Row marginTop={5} alignItems="center">
							<Row>
								{icons.calendar(colors.primary, 15)}
								<Flex ml={3}>
									<Regular>{"May 25, 2025"}</Regular>
								</Flex>
							</Row>

							<Row style={{ marginLeft: 20 }} >
								{icons.clock(colors.primary, 15)}
								<Flex ml={3}>
									<Regular>{"06:30 PM"}</Regular>
								</Flex>
							</Row>
						</Row>

						<Row marginTop={5}>
							<Flex flex={1}>
								{detailView(icons.pound, "Job Fare (£)", "250")}
							</Flex>
							<Flex flex={1}>
								{detailView(icons.pound, "Car Type", "Executive")}
							</Flex>
						</Row>
						<Row marginTop={5}>
							<Flex flex={1}>
								{detailView(icons.pound, "Driver's Fare (£)", "150")}
							</Flex>
							<Flex flex={1}>
								{jobStatus()}
							</Flex>
						</Row>

						{detailView(icons.pound, "Payment Type", "Cash")}
						{detailView(icons.pound, "Detail", "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.")}



					</View>



					<Row marginTop={15} paddingHorizontal={10}>
						<Title>{"Routes"}</Title>
					</Row>
					<Flex mt={5}>
						{taskslist.map((item, index) => {
							return (
								<Row>
									{routeView(item, index)}
									<Flex flex={1}>
										<Pressable
											style={[__styles.taskView, { padding: 10, backgroundColor: colors.lightBG }]} >

											<Row>
												{/* <Flex style={__styles.leftBox} flex={1}>
													<Flex flex={1}>
														<Regular fontFamily='B'>{item?.time}</Regular>
														{item.type != "drop" &&
															<Description >{item?.date}</Description>
														}
													</Flex>

												</Flex> */}
												<Flex flex={3} style={__styles.rightBox} >
													<Row>
														<Flex flex={1}>
															<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>
														</Flex>

														{item.type != "drop" &&
															<Regular color={colors.secondary} fontFamily='B'>{item?.date + ","}</Regular>
														}
														<Flex ml={5}>
															<Regular color={colors.secondary} fontFamily='B'>{item?.time}</Regular>
														</Flex>

													</Row>

													<Flex mt={2}>
														<Row>
															<View style={{ marginTop: 2 }}>
																{icons.location(item.type != "drop" ? colors.pickerPointer : colors.dropPointer, 14)}
															</View>
															<Regular fontSize={14} style={{ marginLeft: 2 }}>{item?.address}</Regular>
														</Row>
													</Flex>




													<View style={{ marginTop: 3 }}>


														<Row>


															<Flex flex={1}>
																{item?.phone &&
																	<Flex mt={2}>
																		<Row style={{ marginRight: 10 }} alignItems="center">
																			{icons.phoneFilled(colors.primary, 12)}
																			<Flex ml={3}>
																				<Regular fontFamily='M' color={colors.primary}>{item?.phone}</Regular>
																			</Flex>
																		</Row>
																	</Flex>
																}
															</Flex>

															{item.type != "drop" && <>

																{item?.person &&
																	<Row alignItems="center">
																		{icons.person(colors.primary, 12)}
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{item?.person}</Regular>
																		</Flex>
																	</Row>}

																{item?.child &&
																	<Row style={{ marginLeft: 10 }} alignItems="center">
																		{icons.child(colors.primary, 12)}
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{1}</Regular>
																		</Flex>
																	</Row>}

																{item?.bags &&
																	<Row style={{ marginLeft: 10 }} alignItems="center">
																		{icons.luggage(colors.primary, 12)}
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{item?.bags}</Regular>
																		</Flex>
																	</Row>
																}

																{item?.handBag &&
																	<Row style={{ marginLeft: 10 }} alignItems="center">
																		{icons.handBag(colors.primary, 12)}
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{1}</Regular>
																		</Flex>
																	</Row>}
															</>}
														</Row>
													</View>

													{item?.note &&
														<View style={{ marginTop: 3 }}>
															<Regular><Regular fontFamily='B' color={colors.primary}>Note: </Regular>{item?.note}</Regular>
														</View>}
												</Flex>
											</Row>
										</Pressable>
									</Flex>
								</Row>
							)
						})}
					</Flex>
				</ScrollView>
			</Flex>

			<OptionModal
				onSelect={onSelect}
				ref={ref_options}

			/>
		</RootView>
	)
}

export default JobDetail

const optionList = () => [
	{
		title: "Edit",
		icon: () => icons.edit2(colors.icon),
		value: 'edit'
	},
	{
		title: "Delete",
		icon: () => icons.trashFilled(colors.icon),
		value: 'delete'
	}
]


const taskslist = [
	{
		type: "pickup",
		person: 2,
		child: 1,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 20 7123 4567",
		bags: 1,
		handBag: 1,
	},
	{
		type: "pickup",
		person: 1,
		child: 0,
		address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
		date: "May 29",
		time: "10:00 PM",
		bags: 3,
		handBag: 0,
		note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
	},
	{
		type: "drop",
		person: 2,
		address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
		date: "May 30",
		time: "12:00 PM",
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