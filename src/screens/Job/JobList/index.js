import { View, Text, FlatList, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { IconsBtnWithTitle } from '../../../components/Buttons'
import routes from '../../../navigations/routes'
import { colors, icons } from '../../../utils'
import { __styles } from './__styles'
import { Description, Regular, Title } from '../../../components/Typography'
import Divider from '../../../UIComponents/Divider'

const JobList = ({ navigation }) => {
	const [selectedTab, setSelectedTab] = useState(0)
	const tab_ref = useRef(null)

	const __renderItem = ({ item, index }) => {
		return (
			<Pressable
				onPress={() => navigation.navigate(routes?.jobDetail)}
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
							{icons.person(colors.icons, 15)}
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
							{icons.luggage(colors.icons, 15)}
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
					backgroundColor: colors.lightBG,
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
							paddingTop: 6,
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
			<Flex flex={1}>
				<Flex flex={1}>
					<FlatList
						data={referene}
						renderItem={__renderItem}
						showsVerticalScrollIndicator={false}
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
		price: 80
	},
	{
		referene: "Ava Thompson",
		date: "Feb 05",
		time: "01:30 PM",
		phone: "+44 10 0294 2048",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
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
