import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { colors, icons } from "../../utils"
import { StyleSheet, View, Image, Dimensions, TouchableOpacity, Pressable, FlatList } from "react-native"
import { Row } from "../../UIComponents/FlexViews"
import { Description, Heading, Regular } from "../../components/Typography"
import { IconButton } from "../../components/Buttons"
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import ImageView from "react-native-image-viewing";
import { useState } from "react"

const DriverDetails = ({ route }) => {
	const { item } = route.params
	const [selectedImg, setSelectedImg] = useState({ isVisible: false, img: { uri: "" } })
	const profileView = () => {
		const context = [
			[
				{ title: "Name", value: item.name },
				{ title: "Contact Number", value: "+4423313989" },
				{ title: "Date of birth", value: "10/10/10" },
				{ title: "Address", value: "Saeed center near jail road" },
			],

			[
				{ title: "Email", value: `${item.name.toLowerCase().split(' ').join("")}@gmail.com` },
				{ title: "password", value: "123234234234" },
			],

			[
				{ title: "Licences", value: "2J2JK4335BN3423K2" },
				{ title: "Expiry", value: "Tomorrow" },
			],
			[
				{ title: "Car Modal", value: item.car },
				{ title: "Car Insurance", value: "2J2JK4335BN3423K2" },
				{ title: "Expiry", value: "10/10/10" },
			]

		]
		return (
			<View
				style={__styles.profile_container}>
				<View>
					<Row alignItems="center" justifyContent="space-between">
						<View style={{}}>
							<Heading fontFamily="B" color={colors.black}>{item.name}</Heading>
							<Regular>{`Uk, London`}</Regular>
						</View>
						<View style={{}}>
							<Image source={{ uri: item.profile }}
								style={{ width: 60, height: 60, borderRadius: 10 }}
							/>
						</View>
					</Row>
				</View>


				<FlatList
					data={context}
					scrollEnabled={false}
					style={{ marginVertical: 10 }}
					KeyExtractor={(_, index) => index.toString()}
					ListHeaderComponent={<Regular fontFamily="B" style={{ marginBottom: 5 }}>Summary</Regular>}
					ItemSeparatorComponent={<View style={{ width: "100%", height: 0.5, backgroundColor: colors.icon, marginVertical: 10 }} />}
					renderItem={({ item }) =>
						<FlatList
							scrollEnabled={false}
							data={item}
							KeyExtractor={(item) => item.value.toString()}
							ItemSeparatorComponent={<View style={{ marginVertical: 3 }} />}
							renderItem={({ item }) =>
								<Row alignItems="center" justifyContent="space-between">
									<Description>{item.title}</Description>
									<Description color={colors.black} fontFamily="s">{item.value}</Description>
								</Row>
							}
						/>
					}
				/>

			</View>
		)
	}

	const carImages = () => {
		const img = [
			"https://www.evanshalshaw.com/-/media/evanshalshaw/blog/nissan-cars-of-the-90s/nissan-300zx-1920x774px.ashx",
			"https://www.indystar.com/gcdn/-mm-/38bd721c1101d3633725caab9219c483a9851ea3/c=0-148-1600-1052/local/-/media/2016/05/11/INGroup/Indianapolis/635985588395006956-300ZX-3.jpg?width=1200&disable=upscale&format=pjpg&auto=webp"
		]
		return (
			<View style={{ marginBottom: 15 }}>
				<Heading color={colors.black} style={{ marginTop: 15, marginBottom: 10 }}>Car Information</Heading>
				<Regular color={colors.black} style={{ marginBottom: 10 }} fontFamily="b">{item.car}</Regular>
				<SwiperFlatList
					data={img}
					renderItem={({ item }) => (
						<Pressable
							onPress={() => setSelectedImg({ isVisible: true, img: { uri: item } })}
						>
							<Image
								source={{ uri: item }}
								style={{ width: Dimensions.get("screen").width - 20, height: 150 }}
							/>
						</Pressable>
					)}
				/>
			</View>
		)
	}

	const jobsView = () => {

		const jobs = [
			{
				title: "Completed",
				val: 29
			},
			{
				title: "Total Earn",
				val: 700
			}
		]

		return (
			<View style={{ marginTop: 15 }}>
				<Heading color={colors.black}>Jobs Evaluation</Heading>

				<View style={{ marginTop: 10 }}>
					<Row alignItems="center" >
						{jobs.map((el, index) =>
							<View key={index} style={{ backgroundColor: colors.lightBG, width: 105, paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5, marginRight: 10 }}>
								<Regular fontFamily="s" >{el.title}</Regular>
								<View style={{ marginTop: 5 }}>
									<Row justifyContent="flex-end">
										<Heading align="right" fontSize={22}>{`${index == 1 ? "£" : ""}${el.val}`}</Heading>
									</Row>
								</View>
							</View>
						)}
					</Row>

				</View>

			</View>
		)
	}


	const licencesView = () => {
		const img = "https://www.jsonline.com/gcdn/presto/2023/06/07/PMJS/f56a262a-db52-4084-9875-aec2f4d990b7-Drivers_license.jpg"
		return (
			<View style={{ marginTop: 10 }}>
				<Regular color={colors.black} fontFamily="B">Driving Licences</Regular>
				<View style={__styles.box_container}>
					<Row alignItems="center">
						<Description>{`Licecnes Number :`}</Description>
						<Description style={{ marginLeft: 5, marginRight: 10 }} fontFamily="B">{`22347283947203948720`}</Description>
						<TouchableOpacity>
							{icons.copy(colors.primary, 17)}
						</TouchableOpacity>
					</Row>
				</View>
				<View style={[__styles.box_container, { marginTop: 10 }]}>
					<Row alignItems="center">
						<Description>{"Expriy Date: "}</Description>
						<Description style={{ marginLeft: 5 }} fontFamily="b">{"10/10/10"}</Description>
					</Row>
				</View>
				<Pressable
					onPress={() => setSelectedImg({ isVisible: true, img: { uri: img } })}
					style={{ width: "100%", height: 150, borderRadius: 10, marginTop: 15, overflow: 'hidden' }}>
					<Image
						source={{ uri: img }}
						style={{ width: "100%", height: "100%" }}
					/>
				</Pressable>
			</View>
		)
	}

	const carLicencesView = () => {
		const img = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Vehicle_Insurance_Certificate_in_India.pdf/page1-1239px-Vehicle_Insurance_Certificate_in_India.pdf.jpg"
		return (
			<View style={{ marginTop: 15 }}>
				<Heading color={colors.black} fontFamily="B">Car Insurance</Heading>
				<View style={__styles.box_container}>
					<Row alignItems="center">
						<Description>{`Licecnes Number :`}</Description>
						<Description style={{ marginLeft: 5, marginRight: 10 }} fontFamily="B">{`22347283947203948720`}</Description>
						<TouchableOpacity>
							{icons.copy(colors.primary, 17)}
						</TouchableOpacity>
					</Row>
				</View>
				<View style={[__styles.box_container, { marginTop: 10 }]}>
					<Row alignItems="center">
						<Description>{"Expriy Date: "}</Description>
						<Description style={{ marginLeft: 5 }} fontFamily="b">{"10/10/10"}</Description>
					</Row>
				</View>
				<Pressable
					onPress={() => setSelectedImg({ isVisible: true, img: { uri: img } })}
					style={{ width: "100%", height: 150, borderRadius: 10, marginTop: 15, overflow: 'hidden' }}>
					<Image
						source={{ uri: img }}
						style={{ width: "100%", height: "100%" }}
					/>
				</Pressable>
			</View>
		)
	}



	return (
		<RootView>
			<MyHeader
				title="Drivers"
				showEdit
			/>
			<FlatList
				data={[0]}
				contentContainerStyle={{ paddingBottom: 50 }}
				showsVerticalScrollIndicator={false}
				renderItem={() =>
					<>
						{profileView()}
						{jobsView()}
						{carImages()}
						{licencesView()}
						{carLicencesView()}
					</>
				}
			/>


			<ImageView
				images={[selectedImg.img]}
				visible={selectedImg.isVisible}
				onRequestClose={() => setSelectedImg({ isVisible: false, img: { uri: "" } })}
			/>
		</RootView>
	)
}

const __styles = StyleSheet.create({
	profile_container: {
		paddingVertical: 10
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
