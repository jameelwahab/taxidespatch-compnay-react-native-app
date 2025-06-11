import { colors, icons } from "../../utils"
import { StyleSheet, View, Image, TouchableOpacity, FlatList, StatusBar, Pressable, Share, Linking } from "react-native"
import { Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular } from "../../components/Typography"
import { IconButton } from "../../components/Buttons"
import ImageView from "react-native-image-viewing";
import { useState } from "react"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import RootView from "../../components/RootView"
import routes from "../../navigations/routes"

const DriverDetails = ({ navigation, route }) => {
	const { item } = route.params
	const [selectedImg, setSelectedImg] = useState({ isVisible: false, img: [{ uri: "" }], index: 0 })
	const { top } = useSafeAreaInsets()

	const profileView = () => {

		return (
			<View
				style={[__styles.profile_container, { paddingTop: top }]}>

				<View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
					<Row alignItems="center" justifyContent="space-between">
						<TouchableOpacity onPress={() => navigation.goBack()}>
							{icons.back(colors.white)}
						</TouchableOpacity>
						<Heading style={{ marginLeft: -15 }} color={colors.white}>Details</Heading>
						<View />
					</Row>
				</View>

				<View style={{ alignItems: "center", justifyContent: "center", marginVertical: 20 }}>
					<View style={{}}>
						<Image source={{ uri: item.profile }}
							style={{ width: 70, height: 70, borderRadius: 50 }}
						/>
					</View>

					<View style={{ alignItems: "center", marginTop: 10 }}>
						<Heading fontFamily="B" color={colors.white}>{item.name}</Heading>
						<Regular color={colors.white}>{item.number}</Regular>
					</View>

					<View style={{ marginTop: 15, marginBottom: 10 }}>
						<Row>
							<IconButton
								handlePress={() => {
									Linking.openURL(`sms:03013636007`)
								}}
								icon={() => icons.message2(colors.white)}
								color={colors.white + '00'}
								style={{ borderWidth: 1, borderColor: colors.white, marginRight: 15 }}
								size={40}
							/>
							<IconButton
								handlePress={() => {
									Linking.openURL(`tel:03013636007`)
								}}
								icon={() => icons.phone(colors.white)}
								color={colors.white + '00'}
								style={{ borderWidth: 1, borderColor: colors.white, marginRight: 15 }}
								size={40}
							/>
							<IconButton
								handlePress={() => Linking.openURL('whatsapp://send?text=&phone=03013636007')}
								icon={() => icons.whatsapp(colors.white)}
								color={colors.white + '00'}
								style={{ borderWidth: 1, borderColor: colors.white, marginRight: 15 }}
								size={40}
							/>
						</Row>
					</View>

				</View>

			</View>
		)
	}

	const summaryView = () => {

		const context = [
			{
				for: "Car Info",
				values: [
				]
			}
		]

		const __renderItem = ({ item, index }) => {
			if (item.type == "imgs")
				return (
					<View style={{ marginTop: 10 }}>
						<Row style={{}}>
							{item.imgs.map((el, index) => index < 4 &&
								<TouchableOpacity
									style={{ marginRight: 10 }}
									key={index}
									onPress={() => setSelectedImg({ isVisible: true, img: item.imgs, index })}
								>
									<View style={{ borderRadius: 5, overflow: "hidden" }}>
										{index == 3 &&
											<View
												style={{ zIndex: 1, backgroundColor: colors.black + '50', alignItems: 'center', justifyContent: "center", position: "absolute", width: "100%", height: "100%" }}>
												<Description color={colors.white}>{item.imgs.length - 4 + "+"}</Description>
											</View>}
										<Image source={el} style={{ width: 78, height: 78, }} />
									</View>
								</TouchableOpacity>
							)}
						</Row>
					</View>

				)
			return (
				<View>
					<Row alignItems="center" justifyContent="space-between">
						<Row alignItems="center">
							<IconButton
								disable
								icon={() => item.icon(colors.primary, 15)}
								size={25}
								color={colors.primary + '22'}
							/>
							<Description style={{ marginLeft: 5 }}>{item.title}</Description>
						</Row>
						<Regular style={{ width: "60%" }} fontFamily="B" align="right">{item.value}</Regular>
					</Row>
				</View>
			)
		}

		return (
			<View style={{ marginHorizontal: 10, marginTop: 20 }}>

				<FlatList
					data={personalInfo}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black}>{"Personal Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: personalInfo,
									type: "Edit",
									index: 0,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>


				<FlatList
					data={credentials}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black}>{"Credentials Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: credentials,
									type: "Edit",
									index: 1,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>


				<FlatList
					data={licence}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black}>{"Licences Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: licence,
									type: "Edit",
									index: 2,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>


				<FlatList
					data={carInfo}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black}>{"Car Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: [...carInfo, ...insuranceInfo, ...motInfo, ...taxiLicence],
									type: "Edit",
									index: 3,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>



				<FlatList
					data={insuranceInfo}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black} fontSize={15}>{"Car Insurance Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: [...carInfo, ...insuranceInfo, ...motInfo, ...taxiLicence],
									type: "Edit",
									index: 3,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>


				<FlatList
					data={motInfo}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black} fontSize={15}>{"Car MOT Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: [...carInfo, ...insuranceInfo, ...motInfo, ...taxiLicence],
									type: "Edit",
									index: 3,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>



				<FlatList
					data={taxiLicence}
					style={{ marginBottom: 15 }}
					ListHeaderComponent={
						<Row alignItems="center" justifyContent="space-between">
							<Heading color={colors.black} fontSize={15}>{"Taxi licence Info"}</Heading>
							<TouchableOpacity
								style={{ padding: 5, marginBottom: 10 }}
								onPress={() => navigation.navigate(routes.addEditDriver, {
									item: [...carInfo, ...insuranceInfo, ...motInfo, ...taxiLicence],
									type: "Edit",
									index: 3,
									profile: item.profile,
								})}
							>
								{icons.edit2(undefined, 13)}
							</TouchableOpacity>
						</Row>
					}
					ItemSeparatorComponent={<View style={{ height: 10 }} />}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={__renderItem}
				/>

			</View>
		)
	}



	return (
		<RootView barStyle="light-content" backgroundColor={colors.white} noStatusBarHeight noSafeArea>

			<FlatList
				data={[0]}
				contentContainerStyle={{ paddingBottom: 50 }}
				showsVerticalScrollIndicator={false}
				renderItem={() =>
					<>
						{profileView()}
						{summaryView()}
					</>
				}
			/>
			<ImageView
				images={selectedImg.img}
				imageIndex={selectedImg.index}
				visible={selectedImg.isVisible}
				onRequestClose={() => setSelectedImg({ isVisible: false, img: [{ uri: "" }] })}
			/>
		</RootView>
	)
}

const personalInfo = [
	{
		title: "Email",
		value: "johnsmith@gmail.com",
		icon: icons.message2
	},
	{
		title: "Address",
		value: "Saeeb Center, Street 8, near neon school",
		icon: icons.point,
	},
	{
		title: "Date of birth",
		value: "10/10/10",
		icon: icons.calendar
	},
	{
		title: "Gender",
		value: "Male",
		icon: icons.person,
	}
]

const credentials = [
	{
		title: "Email",
		value: "johnsmith@gmail.com",
		icon: icons.message2
	},
	{
		title: "Password",
		value: "***********",
		icon: icons.lock,
	}
]

const licence = [
	{
		title: "Number",
		key: "licenceID",
		value: "2323kj23h23v23p23j23k",
		icon: icons.card
	},
	{
		title: "Expiry Date",
		key: "licenceExpiry",
		value: "10/10/10",
		icon: icons.calendar
	},
	{
		type: "imgs",
		imgs: [
			{ uri: "https://npr.brightspotcdn.com/dims4/default/4d8d296/2147483647/strip/true/crop/410x268+0+0/resize/880x575!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Flegacy%2Fsites%2Fkplu%2Ffiles%2F201304%2F032613AJ_ConfidentialLicense2_0.jpg" },
			{ uri: "https://internationaldrivingpermit.org/wp-content/uploads/2024/03/fakeIDp3.png" }
		],
	}
]

const carInfo = [
	{
		title: "Model Name",
		key: "modelName",
		value: "Toyota F1 F2",
		icon: icons.car,
	},
	{
		title: "Model Year",
		key: "modelYear",
		value: "2024",
		icon: icons.calendar,
	},
	{
		title: "Car Number",
		key: "carNumber",
		value: "66456",
		icon: icons.car,
	},
	{
		title: "Seats",
		key: "seats",
		value: "4",
		icon: icons.seat,
	},
	{
		type: "imgs",
		imgs: [
			{ uri: "https://preview.redd.it/v4b1yhny2b091.jpg?width=640&crop=smart&auto=webp&s=80678ed62f539a7ee8bdf1b50a5879d839184ba2" },
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQutxhG9WzLe6pCkGrUzRDcn8aHdT8-eI4IKvDxoAq0oG7CNDuOik_Gv6ss21j8hwjERDU&usqp=CAU" },
			{ uri: "https://s1.cdn.autoevolution.com/images/news/toyota-supra-gt-r-looks-like-a-supercar-killer-146329_1.jpg" },
			{ uri: "https://w0.peakpx.com/wallpaper/5/149/HD-wallpaper-nissan-gtr-vs-supra-nissan-gtr-toyota-supra-cars-deviantart.jpg" },
			{ uri: "https://preview.redd.it/v4b1yhny2b091.jpg?width=640&crop=smart&auto=webp&s=80678ed62f539a7ee8bdf1b50a5879d839184ba2" },
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQutxhG9WzLe6pCkGrUzRDcn8aHdT8-eI4IKvDxoAq0oG7CNDuOik_Gv6ss21j8hwjERDU&usqp=CAU" },
			{ uri: "https://s1.cdn.autoevolution.com/images/news/toyota-supra-gt-r-looks-like-a-supercar-killer-146329_1.jpg" },
			{ uri: "https://w0.peakpx.com/wallpaper/5/149/HD-wallpaper-nissan-gtr-vs-supra-nissan-gtr-toyota-supra-cars-deviantart.jpg" }
		],
	}
]

const insuranceInfo = [
	{
		title: "Insurance ID",
		key: "insuranceID",
		value: "32j32kj23if0das0aj0dsfj0",
		icon: icons.card,
	},
	{
		title: "Expiry Date",
		key: "insuranceExpiry",
		value: "10/10/10",
		icon: icons.calendar
	},
]

const motInfo = [
	{
		title: "MOT ID",
		key: "motID",
		value: "32j32kj23if0das0aj0dsfj0",
		icon: icons.card,
	},
	{
		title: "Expiry Date",
		key: "motExpiry",
		value: "10/10/10",
		icon: icons.calendar
	},
	{
		type: "imgs",
		imgs: [
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxLPrPtp7VDexHVNnJ8PoldUcRLhrycE3DFw&s" },
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVK0roJUh64fS4M1oeZUlCIY82N5-_xdB4gg&s" },
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1z9uSwjABayjZh1ERwmD5BQm_OoUNuWazMQ&s" }
		]
	}

]

const taxiLicence = [
	{
		title: "Licence ID",
		key: "taxiID",
		value: "32j32kj23if0das0aj0dsfj0",
		icon: icons.card,
	},
	{
		title: "Expiry Date",
		key: "taxiExpiry",
		value: "10/10/10",
		icon: icons.calendar
	},
	{
		type: "imgs",
		imgs: [
			{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLQE-sBAIry1bfy88w1On6e8WvBA2aVbruYg&s" },
			{ uri: "https://thumbs.dreamstime.com/b/new-jersey-driver-s-license-isolated-white-background-person-352499021.jpg" }
		]
	}
]

const __styles = StyleSheet.create({
	profile_container: {
		backgroundColor: colors.primary,
		borderBottomRightRadius: 20,
		borderBottomLeftRadius: 20,
	},
	box_container: {
		paddingHorizontal: 7,
		paddingVertical: 10,
		borderRadius: 5,
		backgroundColor: colors.lightBG,
		marginTop: 5
	}
})

export default DriverDetails
