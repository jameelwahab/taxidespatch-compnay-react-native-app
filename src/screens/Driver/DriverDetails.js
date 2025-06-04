import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { colors, icons } from "../../utils"
import { StyleSheet, View, Image, Dimensions, TouchableOpacity, Pressable, FlatList, StatusBar } from "react-native"
import { Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular } from "../../components/Typography"
import { IconButton } from "../../components/Buttons"
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import ImageView from "react-native-image-viewing";
import { useState } from "react"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const DriverDetails = ({ navigation, route }) => {
	const { item } = route.params
	const [selectedImg, setSelectedImg] = useState({ isVisible: false, img: { uri: "" } })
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
						<Heading fontFamily="B" color={colors.white}>{item.number}</Heading>
						<Regular color={colors.white}>{`Uk, London`}</Regular>
					</View>

					<View style={{ marginTop: 15, marginBottom: 10 }}>
						<Row>
							<IconButton
								icon={() => icons.message2(colors.white)}
								color={colors.white + '00'}
								style={{ borderWidth: 1, borderColor: colors.white, marginRight: 15 }}
								size={40}
							/>
							<IconButton
								icon={() => icons.phone(colors.white)}
								color={colors.white + '00'}
								style={{ borderWidth: 1, borderColor: colors.white, marginRight: 15 }}
								size={40}
							/>
							<IconButton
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
				for: "Info",
				values: [
					{
						title: "Name",
						value: item.name,
						icon: icons.phone,
					},
					{
						title: "Email",
						value: item.name.toLowerCase().split(" ").join("") + "@gmail.com",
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
			},
			{
				for: "Credentials",
				values: [
					{
						title: "Email",
						value: item.name.toLowerCase().split(" ").join("") + "@gmail.com",
						icon: icons.message2
					},
					{
						title: "Password",
						value: "***********",
						icon: icons.lock,
					}
				]
			},
			{
				for: "Licences",
				values: [
					{
						title: "Number",
						value: "2323kj23h23v23p23j23k",
						icon: icons.card
					},
					{
						title: "Expiry Date",
						value: "10/10/10",
						icon: icons.calendar
					},
				]
			},
			{
				for: "Car Info",
				values: [
					{
						title: "Model Name",
						value: item.car,
						icon: icons.car,
					},
					{
						title: "Insurance Number",
						value: "32j32kj23if0das0aj0dsfj0",
						icon: icons.card,
					},
					{
						title: "Expiry Date",
						value: "10/10/10",
						icon: icons.calendar
					}
				]
			}
		]

		return (
			<View style={{ marginHorizontal: 10, marginTop: 20 }}>
				<FlatList
					data={context}
					KeyExtractor={(_, index) => index.toString()}
					ItemSeparatorComponent={<View style={{ borderColor: colors.border, marginVertical: 10 }} />}
					renderItem={({ item }) =>
						<View>
							<Heading color={colors.black}>{item.for}</Heading>
							<FlatList
								style={{ marginTop: 10 }}
								data={item.values}
								ItemSeparatorComponent={<View style={{ height: 10 }} />}
								KeyExtractor={(_, index) => index.toString()}
								renderItem={({ item }) =>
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
											<Description style={{ width: "50%" }} fontFamily="B" align="right">{item.value}</Description>
										</Row>
									</View>
								}
							/>
						</View>
					}
				/>
			</View>
		)
	}



	return (
		<>
			<StatusBar barStyle="light-content" />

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
				images={[selectedImg.img]}
				visible={selectedImg.isVisible}
				onRequestClose={() => setSelectedImg({ isVisible: false, img: { uri: "" } })}
			/>
		</>
	)
}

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
