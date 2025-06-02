import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { Dimensions, KeyboardAvoidingView, Pressable, View, ScrollView } from "react-native"
import { Regular, Title } from "../../components/Typography";
import { Row } from "../../UIComponents/FlexViews";
import { IconButton, MyButton, formRatioBtn } from "../../components/Buttons";
import { colors, icons } from "../../utils";
import { FlatList } from "react-native"
import { useEffect, useRef, useState } from "react";
import { Formik } from "formik";
import MyInputs from "../../components/MyInputs";

const width = Dimensions.get("screen").width

const EditAddDriver = ({ navigation, route }) => {
	const { type } = route.params;
	const swiperRef = useRef(null)
	const [currSwiper, setCurrSwiper] = useState(0)

	useEffect(() => {
		swiperRef.current?.scrollToIndex({ index: currSwiper, animated: true })
	}, [currSwiper])

	const infoForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 20 }}>
				<Title>Personal Info</Title>
				<Formik
					initialValues={{ firstName: "", lastName: "", gender: "Male", date: "", number: "", address: "" }}
				>
					{({ handleChange, values, handleSubmit, setFieldValue }) => (
						<View>
							<MyInputs
								label="First Name"
								values={values.firstName}
								placeholder="John"
								handleChange={handleChange('firstName')}
							/>
							<MyInputs
								label="Last Name"
								placeholder="smith"
								values={values.lastName}
								handleChange={handleChange('lastName')}
							/>

							{formRatioBtn({ title: "Gender", list: ["Male", "Female"], selected: values.gender, handleSelect: (el) => setFieldValue("gender", el) })}

							<MyInputs
								label="Date of Birth"
								placeholder="10/10/10"
								values={values.data}
								handleChange={handleChange('date')}
							/>
							<MyInputs
								label="Contact Number"
								placeholder="0101000661"
								values={values.number}
								handleChange={handleChange('number')}
							/>
							<MyInputs
								label="Address"
								placeholder="Some place only you know"
								values={values.address}
								handleChange={handleChange('address')}
							/>
						</View>
					)}
				</Formik>
			</View>
		)
	}

	const headerViews = () => {
		return (
			<Row>
				{headerList.map((el, index) =>
					<Row key={index} >
						<Pressable style={{ alignItems: 'center', justifyContent: 'center' }}>
							<IconButton
								handlePress={() => setCurrSwiper(index)}
								icon={() => currSwiper > index ? icons.check(colors.white, 17) : el.icon((currSwiper > index || index == currSwiper) ? colors.white : undefined)}
								color={(currSwiper > index || index == currSwiper) ? colors.primary : colors.lightBG}
								size={40}
							/>
							<Regular>{el.title}</Regular>
						</Pressable>
						{index != 3 && <View
							style={{ width: 47, backgroundColor: currSwiper > index ? colors.primary : colors.lightBG, height: 5, borderRadius: 50, marginTop: 17, marginHorizontal: 3 }}
						/>}
					</Row>
				)}
			</Row>
		)
	}

	const authForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 20 }}>
				<Title>Account Credentials</Title>
			</View>
		)
	}

	return (
		<RootView>
			<KeyboardAvoidingView style={{ flex: 1, }} enabled behavior="padding">
				<ScrollView style={{}} showsVerticalScrollIndicator={false}>
					<MyHeader title={type} />
					{headerViews()}
					<View style={{ flex: 1, marginHorizontal: -10 }}>
						<FlatList
							horizontal
							ref={swiperRef}
							scrollEnabled={false}
							data={[...Array(4)]}
							renderItem={({ _, index }) =>
								index == 0 ? infoForms() :
									index == 1 ? authForms() :
										<View
											style={{ flex: 1, width: width, }}
										>
											<Regular>{index}</Regular>
										</View>
							}
						/>
					</View>
					<MyButton
						handlePress={() => currSwiper != 3 && setCurrSwiper(currSwiper + 1)}
						customView={() => currSwiper == 3 ? <Regular color={colors.white}>Submit</Regular> : icons.right2(colors.white)}
						color={colors.primary}
						style={{ marginBottom: 10, marginTop: 50 }}
					/>
				</ScrollView>
			</KeyboardAvoidingView>
		</RootView>

	)
}

const headerList = [
	{
		title: "Info",
		icon: icons.person,
	},
	{
		title: "Auth",
		icon: icons.lock,
	},
	{
		title: "Licencies",
		icon: icons.shield,
	},
	{
		title: "Car Info",
		icon: icons.car
	}
]


export default EditAddDriver
