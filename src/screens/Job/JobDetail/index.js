import { View, Text, TouchableOpacity, Image, Pressable, Alert, ScrollView, StyleSheet } from 'react-native'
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
			<Row marginTop={10} marginBottom={10} alignItems="center" justifyContent="space-between">
				<Row alignItems="center">
					{/* {!!icon &&
            <IconButton
              disable
              icon={() => icon(colors.primary, 15)}
              size={30}
              color={colors.primaryLight}
            />} */}
					<Flex style={{}} flex={1} >
						<Description fontSize={12} >{title}</Description>
					</Flex>
					<Regular fontSize={13} fontFamily="B" >{value}</Regular>
				</Row>
			</Row>

		)
	}

	const routeView = (item, index,) => {
		return (
			<View style={{ width: 20, marginLeft: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0) ? colors.white : colors.icons, flex: 1 }} />
				<View style={{ width: 20, height: 20, backgroundColor: item?.type == "pickup" ? "#428D4D" : "#D73131", borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
					<Regular fontSize={13}
						// color={item?.type == "pickup" ? "#428D4D" : "#D73131"}
						color={colors.white}

						fontFamily='B' >
						{alphabets[index]}
					</Regular>
				</View>
				{/* {icons.location(index != 2 ? "#428D4D" : "#D73131", 15)} */}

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

						onPress={()=>navigation.navigate(routes?.driverDetail,{item:driver,edit:false})}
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

	return (
		<RootView paddingHorizontal={0}>
			<Flex ph={10}>
				<MyHeader title='Job Overview' rightIcon={() => icons.threeDots(colors.white)}
					rightIconOnPress={() => ref_options?.current?.openModal(optionList)}
				/>
			</Flex>
			<Flex flex={1} mt={7}>
				<ScrollView showsVerticalScrollIndicator={false}>
					<View style={__styles.taskView}>
						{detailView(icons.person, "Reference", "Ava Thompson")}
						{detailView(icons.pound, "Fare", "£250")}
						{detailView(icons.calendar, "Date", "May 25, 2025")}
						{detailView(icons.clock, "Time", "06:30 PM")}
					</View>
					<Flex mt={10} ph={10}>

						<Row alignItems="center" justifyContent="space-between">
							<Title style={{ marginBottom: !!driver ? 10 : 0 }}>{!!driver ? "Assigned Driver" : "Assign Driver"}</Title>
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

					<Row marginTop={10} paddingHorizontal={10}>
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
												<Flex style={__styles.leftBox} flex={1}>
													<Flex flex={1}>
														<Regular fontFamily='B'>{item?.time}</Regular>
														{item.type != "drop" &&
															<Description >{item?.date}</Description>
														}
													</Flex>

													{/* <Pressable
                      style={{ height: 20, width: 20, backgroundColor: colors.primaryLight, borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
                      {icons.drag(colors.primary, 18)}
                    </Pressable> */}


												</Flex>
												<Flex flex={3} style={__styles.rightBox} >

													<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>

													{item?.phone &&
														<Flex mt={2}>
															<Row alignItems="center">
																{icons.phoneFilled(undefined, 12)}
																<Flex ml={3}>
																	<Regular fontFamily='B' color={colors.primary} >{item?.phone}</Regular>
																</Flex>
															</Row>
														</Flex>
													}

													<Flex mt={2}>
														<Row>
															<View style={{ marginTop: 3 }}>
																{icons.location(item.type != "drop" ? colors.pickerPointer : colors.dropPointer, 12)}
															</View>
															<Regular style={{ marginLeft: 2 }}>{item?.address}</Regular>
														</Row>
													</Flex>


													<View style={{ marginTop: 3 }}>
														<Row>
															<Row alignItems="center">
																{icons.person(colors.primary, 12)}
																<Flex ml={2}>
																	<Regular fontFamily='M' color={colors.primary}>{item?.person}</Regular>
																</Flex>
															</Row>

															{item?.bags &&
																<Row style={{ marginLeft: 10 }} alignItems="center">
																	{icons.luggage(colors.primary, 12)}
																	<Flex ml={2}>
																		<Regular fontFamily='M' color={colors.primary}>{item?.bags}</Regular>
																	</Flex>
																</Row>
															}
														</Row>
													</View>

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
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 20 7123 4567",
		bags: 1,
	},
	{
		type: "pickup",
		person: 1,
		address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
		date: "May 29",
		time: "10:00 PM",
		bags: 3,
	},
	{
		type: "drop",
		person: 2,
		address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
		date: "May 30",
		time: "12:00 PM",
	}
]
