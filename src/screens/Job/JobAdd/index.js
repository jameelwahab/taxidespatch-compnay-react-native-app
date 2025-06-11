import { View, ScrollView, useWindowDimensions, FlatList, Pressable, TouchableOpacity } from 'react-native'
import React, { useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import { MyButton } from '../../../components/Buttons'
import { colors, icons } from '../../../utils'
import { Description, Regular, Title } from '../../../components/Typography'
import { __styles } from './__styles'
import routes from '../../../navigations/routes'
import MyModalList from '../../../components/MyModalList'



const JobAdd = ({ navigation }) => {
	const ref_swiper = useRef();
	const width = useWindowDimensions().width;
	const [locationList, setLocationList] = useState(taskslist)
	const [payMeth, setPayMeth] = useState("")
	const ref_car_selection = useRef(null)
	const [carType, setCarType] = useState("")

	const informationView = () => {
		return (
			<View style={{ width, flex: 1, paddingHorizontal: 10 }}>
				<ScrollView showsVerticalScrollIndicator={false}>
					<MyInputs
						label="Refernce Name"
						placeholder="John..."
					/>

					<MyInputs
						label="Detail"
						placeholder="Any instruction or detail about job"
					/>

					<MyInputs
						label="Car Type"
						value={carType}
						placeholder="Add your car type"
						rightIcon={() => icons.down2(colors.primary, 17)}
						onPress={() => ref_car_selection.current.openModal()}
					/>

					<Row>
						<Flex flex={1} >

							<MyInputs
								label="Job's Fare"
								isNumber={true}
								placeholder="200..."
								rightIcon={() => icons?.pound(colors.primary, 15)}

							/>
						</Flex>
						<Flex flex={1} ml={10} >
							<MyInputs
								label="Driver's Fare"
								isNumber={true}
								placeholder="200..."
								rightIcon={() => icons?.pound(colors.primary, 15)}

							/>
						</Flex>

					</Row>

					<View style={{ marginTop: 10 }}>
						<Regular fontFamily='B'>Payment option</Regular>

						<Row alignItems="center">
							<Flex flex={1}>
								<Pressable
									onPress={() => setPayMeth("cash")}
									style={{ marginTop: 10, flex: 1, }}
								>
									<Row>
										<View style={{ width: 5, height: 5, padding: 4, backgroundColor: colors.white, borderWidth: 5, borderColor: payMeth == "cash" ? colors.primary : colors.border + '70', borderRadius: 50 }} />
										<Regular style={{ marginLeft: 5 }}>Cash</Regular>
									</Row>
								</Pressable>
							</Flex>

							<Flex flex={1}>
								<Pressable
									onPress={() => setPayMeth("bank")}
									style={{ marginTop: 10, flex: 1, }}
								>
									<Row>
										<View style={{ width: 5, height: 5, padding: 4, backgroundColor: colors.white, borderWidth: 5, borderColor: payMeth == "bank" ? colors.primary : colors.border + '70', borderRadius: 50 }} />
										<Regular style={{ marginLeft: 5 }}>Bank</Regular>
									</Row>
								</Pressable>
							</Flex>
						</Row>

					</View>


					<Flex mt={10}>
						<Regular fontFamily='B' style={{ marginVertical: 5 }} >{"Job Routes"}</Regular>
					</Flex>

				</ScrollView>
			</View>
		)
	}


	const footerView = () => {
		return (
			<View style={{ paddingHorizontal: 10 }}>
				<MyButton
					style={{ marginTop: 0 }}
					handlePress={() => navigation.navigate(routes?.addLocation)}
					title='Add Route'
				/>
				{/* <Pressable
          onPress={() => navigation.navigate(routes?.addLocation)}
          style={__styles.addView}>
          {icons.plus(colors.primary)}
          <Title color={colors.primary} >{"Add Route"}</Title>
        </Pressable> */}
			</View>
		)
	}


	const __renderLocation = () => {
		return (
			<View style={__styles.locationRootView}>

			</View>
		)
	}
	const LoctionView = () => {
		return (
			<View style={{ width, flex: 1, }}>
				<FlatList
					data={locationList}
					renderItem={__renderLocation}
				/>

			</View>
		)
	}

	const routeView = (index, isActive) => {
		return (
			<View style={{ width: 40, marginRight: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0 && !isActive) ? colors.white : colors.icons, flex: 1 }} />
				<View style={{ height: 10, width: 10, borderRadius: 10 / 2, backgroundColor: colors.icons, alignItems: "center", justifyContent: "center" }} >
					<View style={{ height: 5, width: 5, borderRadius: 5 / 2, backgroundColor: colors.white }} />
				</View>
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1) && !isActive) ? colors.white : colors.icons, flex: 1 }} />
			</View>
		)
	}

	const __renderItem = ({ item, index, }) => {
		return (
			<Row>
				<Flex flex={1}>
					<Pressable
						style={[__styles.taskView, { backgroundColor: colors.inputView }]} >

						<Row>
							<Flex style={__styles.leftBox} flex={1}>
								<Flex flex={1}>
									{item?.type == "pickup" ?
										<>
											<Regular fontFamily='B'>{item?.time}</Regular>
											<Description  >{item?.date}</Description>
										</> :
										<Regular fontFamily='B'>{item?.date}</Regular>}
								</Flex>
							</Flex>


							<Flex flex={3} style={__styles.rightBox} >
								<Row alignItems="center">
									<Flex flex={1}>
										<Row alignItems="center">
											<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>
											<TouchableOpacity style={{ marginLeft: 10 }} onPress={() => navigation.navigate(routes?.addLocation)}>
												<Row alignItems="center">
													{icons.edit2(colors.primary, 15)}
												</Row>
											</TouchableOpacity>
										</Row>
									</Flex>

									<Row justifyContent="flex-end">
										<Flex ml={15} >
											<TouchableOpacity>
												<Row alignItems="center">
													{icons.trashFilled(colors.tomato, 15)}
												</Row>
											</TouchableOpacity>
										</Flex>
									</Row>

								</Row>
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
											{icons.location(item?.type == "pickup" ? colors.pickerPointer : colors.dropPointer, 12)}
										</View>
										<Regular style={{ marginLeft: 2 }}>{item?.address}</Regular>
									</Row>
								</Flex>

								{item?.type == "pickup" &&
									<View style={{ marginTop: 3 }}>
										<Row>
											<Row alignItems="center">
												{icons.person(colors.icon, 12)}
												<Flex ml={2}>
													<Regular fontFamily='M' >{item?.person}</Regular>
												</Flex>
											</Row>

											<Row style={{ marginLeft: 10 }} alignItems="center">
												{icons.luggage(colors.icon, 12)}
												<Flex ml={2}>
													<Regular fontFamily='M' >{item?.bags}</Regular>
												</Flex>
											</Row>
										</Row>
									</View>
								}

							</Flex>
						</Row>
					</Pressable>
				</Flex>
			</Row>
		)
	}

	const seprator = (...extra) => {
		console.log(extra, "extra")
		return (
			<View>
				<Row marginTop={10} justifyContent="center">
					{icons.down(colors.icon)}</Row>
			</View>
		)
	}

	const rightView = () => {
		return (
			<TouchableOpacity
				onPress={() => navigation.goBack()}
				style={{ backgroundColor: colors.secondary, borderRadius: 5, paddingHorizontal: 15, paddingVertical: 5 }} >
				<Regular fontFamily='B' color={colors.white}>SAVE</Regular>
			</TouchableOpacity>
		)
	}
	return (
		<RootView paddingHorizontal={0}  >
			<Flex flex={1} >
				<View style={{ paddingHorizontal: 10 }}>
					<MyHeader title='Add Job' rightView={rightView} />
				</View>
				<Flex flex={1} >

					<FlatList
						data={locationList}
						keyExtractor={(item) => item.address}
						renderItem={__renderItem}
						ListHeaderComponent={informationView()}
						ListFooterComponent={footerView()}
					/>

				</Flex>
			</Flex>


			<MyModalList
				list={["7-seater", "Saloon", "Executive"]}
				title="Please select the car type"
				ref={ref_car_selection}
				onSelected={(data) => setCarType(data)}
			/>

		</RootView>
	)
}

export default JobAdd

const taskslist = [
	{
		type: "pickup",
		person: 2,
		bags: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 20 7123 4567"
	},
	{
		type: "pickup",
		person: 1,
		bags: 0,
		address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
		date: "May 29",
		time: "10:00 PM"
	},
	{
		type: "drop",
		person: 2,
		bags: 2,
		address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
		date: "May 30",
		time: "12:00 PM",
		estimatedTime: 120
	}
]
