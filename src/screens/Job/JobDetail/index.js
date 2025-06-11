import { View, Text, TouchableOpacity, Pressable, Alert, ScrollView } from 'react-native'
import React, { useRef } from 'react'
import RootView from '../../../components/RootView'
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import StatView from '../../../components/StatView'
import { __styles } from './__styles'
import { colors, icons } from '../../../utils'
import { IconButton } from '../../../components/Buttons'
import OptionModal from '../../../components/OptionModal'
import routes from '../../../navigations/routes'

const JobDetail = ({ navigation }) => {

	const ref_options = useRef()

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

	const routeView = (index, isActive = false) => {
		return (
			<View style={{ width: 20, marginLeft: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0 && !isActive) ? colors.white : colors.icons, flex: 1 }} />
				<View style={{ height: 10, width: 10, borderRadius: 10 / 2, backgroundColor: colors.icons, alignItems: "center", justifyContent: "center" }} >
					<View style={{ height: 5, width: 5, borderRadius: 5 / 2, backgroundColor: colors.white }} />
				</View>
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1) && !isActive) ? colors.white : colors.icons, flex: 1 }} />
			</View>
		)
	}

	return (
		<RootView paddingHorizontal={0}>
			<Flex ph={10}>
				<MyHeader title='Job Overview' rightIcon={() => icons.threeDots()}
					rightIconOnPress={() => ref_options?.current?.openModal(optionList)}
				/>
			</Flex>
			<Flex flex={1}>
				<ScrollView showsVerticalScrollIndicator={false}>
					<View style={__styles.taskView}>

						{detailView(icons.person, "Reference", "Ava Thompson")}
						{detailView(icons.pound, "Fare", "£250")}


						{detailView(icons.calendar, "Date", "May 25, 2025")}
						{detailView(icons.clock, "Time", "06:30 PM")}

						{/* <StatView title={"Reference"} value={"Ava Thompson"} />
          <StatView title={"Fare"} value={"£250"} />
          <StatView title={"Date"} value={"May 25, 2025"} />
          <StatView borderWidth={0} uppercase title={"Time"} value={"06:30 PM"} /> */}
					</View>
					<Flex mt={10} ph={10}>
						<Title>{"Assign Driver"}</Title>
						<Flex>
							<View style={{ paddingHorizontal: 10 }}>
								<Pressable
									onPress={() => navigation.navigate(routes?.selectDriver)}
									style={__styles.addView}>
									{icons.plus(colors.primary)}
									<Title color={colors.primary} >{"Select Driver"}</Title>
								</Pressable>
							</View>
						</Flex>
					</Flex>

					<Row marginTop={10} paddingHorizontal={10}>
						<Title>{"Routes"}</Title>
					</Row>
					<Flex mt={5}>
						{taskslist.map((item, index) => {
							return (
								<Row>
									{routeView(index)}
									<Flex flex={1}>
										<Pressable
											style={[__styles.taskView, { padding: 10, backgroundColor: colors.lightBG }]} >

											<Row>
												<Flex style={__styles.leftBox} flex={1}>
													<Flex flex={1}>
														<Regular fontFamily='B'>{item?.time}</Regular>
														<Description >{item?.date}</Description>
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
																{icons.phoneFilled(colors.primary, 12)}
																<Flex ml={3}>
																	<Regular fontFamily='B' color={colors.primary} >{item?.phone}</Regular>
																</Flex>
															</Row>
														</Flex>
													}

													<Flex mt={2}>
														<Row>
															<View style={{ marginTop: 3 }}>
																{icons.location(colors.primary, 12)}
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
