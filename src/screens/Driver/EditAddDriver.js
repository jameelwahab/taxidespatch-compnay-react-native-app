import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { Dimensions, KeyboardAvoidingView, Pressable, View, Platform, BackHandler } from "react-native"
import { Description, Regular, Title } from "../../components/Typography";
import { Row } from "../../UIComponents/FlexViews";
import { IconButton, MyButton, formRatioBtn } from "../../components/Buttons";
import { colors, icons } from "../../utils";
import { FlatList } from "react-native"
import { useCallback, useEffect, useRef, useState } from "react";
import { Formik } from "formik";
import MyInputs from "../../components/MyInputs";
import ImageUploader from "../../components/ImageUploader";
import { useFocusEffect } from "@react-navigation/native";

const width = Dimensions.get("screen").width

const EditAddDriver = ({ navigation, route }) => {
	const { type } = route.params;
	const swiperRef = useRef(null)
	const [currSwiper, setCurrSwiper] = useState(0)

	useEffect(() => {
		swiperRef.current?.scrollToIndex({ index: currSwiper, animated: true })
		console.log(currSwiper, "from effect")
	}, [currSwiper])

	useFocusEffect(
		useCallback(() => {
			BackHandler.addEventListener("hardwareBackPress", haneBackPress)
		}, [currSwiper])
	)

	const haneBackPress = () => {
		if (currSwiper == 0) {
			navigation.goBack()
			return true
		}
		else {
			setCurrSwiper(currSwiper - 1)
			return true
		}
	}


	const infoForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 20 }}>
				<Title>Personal Info</Title>
				<Description>Please fill the driver personal information in belows fields.</Description>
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

							<ImageUploader style={{ marginTop: 10, marginBottom: 5 }} />

							{formRatioBtn({
								title: "Gender",
								list: ["Male", "Female"],
								selected: values.gender,
								handleSelect: (el) => setFieldValue("gender", el),
								style: { marginBottom: -10 }
							})}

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
								icon={() => currSwiper > index ? icons.check(colors.white, 14) : el.icon((currSwiper > index || index == currSwiper) ? colors.white : undefined, 16)}
								color={(currSwiper > index || index == currSwiper) ? colors.primary : colors.lightBG}
								size={35}
							/>
							<Regular fontSize={11} fontFamily="s">{el.title}</Regular>
						</Pressable>
						{index != 3 && <View
							style={{
								width: width / (Platform.OS == "android" ? 6.6 : 5.6),
								backgroundColor: currSwiper - 1 == index ? undefined : (currSwiper > index ? colors.primary : colors.lightBG),
								height: 5,
								borderRadius: 50,
								marginTop: 17,
								marginHorizontal: 3,
								overflow: 'hidden'
							}}
						>
							{currSwiper - 1 == index &&
								<Row>
									{[...Array(15)].map((_, index) => <View key={index} style={{ backgroundColor: colors.primary, borderRadius: 50, width: 5, height: 5, marginRight: 5 }} />)}
								</Row>
							}
						</View>
						}
					</Row>
				)}
			</Row>
		)
	}

	const authForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 20 }}>
				<Title>Account Credentials</Title>
				<Description>Please Enter the email and password that driver would use to login into the app.</Description>
				<Formik
					initialValues={{ email: "", password: "" }}
				>
					{({ handleChange, values, handleBlur }) => (
						<View style={{ marginTop: 10 }}>
							<MyInputs
								label="Email"
								value={values.email}
								handleChange={handleChange('email')}
								placeholder="Johnsmith@gmail.com"
								style={{ width: "100%" }}
							/>

							<MyInputs
								label="Password"
								placeholder="**********"
								value={values.password}
								handleChange={handleChange("password")}
								onBlur={handleBlur("password")}
								isPassword={true}
							/>
						</View>
					)}
				</Formik>
			</View>
		)
	}

	const licenceView = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 20 }}>
				<Title>Licence Credentials</Title>
				<Description>{`Please fill the licences form that requir below. As it's import to know if the driver can drive`}</Description>
				<Formik
					initialValues={{ number: "", expiry: "" }}
				>
					{({ values, handleChange, handleSubmit, handleBlur }) => (
						<View style={{ marginTop: 0 }}>
							<MyInputs
								label="Licence"
								value={values.number}
								handleChange={handleChange('number')}
								placeholder="**************"
								style={{ width: "100%" }}
							/>

							<MyInputs
								label="Expiry Date"
								value={values.expiry}
								handleChange={handleChange('expiry')}
								placeholder="01/01/01"
								style={{ width: "100%" }}
							/>

							<ImageUploader label="Licence Front Image" style={{ marginVertical: 10 }} />
							<ImageUploader label="Licence Back Image" />


						</View>
					)}
				</Formik>

			</View>
		)
	}

	const carForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: 10 }}>
				<Formik
					initialValues={{ model: "", year: "", plate: "", seats: "", insurID: "", insurExp: "", motID: "", motExp: "" }}
				>
					{({ values, handleChange, handleSubmit, handleBlur }) => (
						<View style={{ marginTop: 0 }}>
							<Title>Car information</Title>
							<Description>{`Please fill the car detail of the driver. It's would be nice to see if car is alright or not.`}</Description>

							<MyInputs
								label="Model Name"
								value={values?.model}
								placeholder="Toyota Supra"
								handleChange={handleChange('model')}
								style={{ width: "100%" }}
							/>

							<MyInputs
								label="Model Year"
								value={values?.year}
								placeholder="2024"
								handleChange={handleChange('year')}
								style={{ width: "100%" }}
							/>

							<MyInputs
								label="Car Number"
								value={values?.plate}
								placeholder="#####"
								handleChange={handleChange('plate')}
								style={{ width: "100%" }}
							/>

							<MyInputs
								label="Number of Seats"
								value={values?.seats}
								placeholder="1"
								handleChange={handleChange('seats')}
								style={{ width: "100%" }}
							/>



							<ImageUploader label="Car Images" style={{ marginVertical: 10 }} multiple={true} />

							<View>
								<Title style={{ marginTop: 20, }}>Insurance information</Title>
								<Description>Car Insurance information is required to make sure the vechicle is not illegal</Description>
								<MyInputs
									label="ID"
									value={values.insurID}
									handleChange={handleChange('insurID')}
									placeholder="000000000"
									style={{ width: "100%" }}
								/>

								<MyInputs
									label="Expiry Date"
									value={values.insurExp}
									handleChange={handleChange('insurExp')}
									placeholder="01/01/01"
									style={{ width: "100%" }}
								/>

								<ImageUploader label="Licence Image" style={{ marginVertical: 10 }} />
							</View>

							<View>
								<Title style={{ marginTop: 20, }}>MOT information</Title>
								<Description>{"Car MOT is require to make sure your vehicle is alright and is ready for the customers"}</Description>
								<MyInputs
									label="ID"
									value={values.motID}
									handleChange={handleChange('motID')}
									placeholder="000000000"
									style={{ width: "100%" }}
								/>

								<MyInputs
									label="Expiry Date"
									value={values.motExp}
									handleChange={handleChange('motExp')}
									placeholder="01/01/01"
									style={{ width: "100%" }}
								/>

								<ImageUploader label="MOT Image" style={{ marginVertical: 10 }} />
							</View>



						</View>
					)}
				</Formik>
			</View>
		)
	}

	return (
		<RootView>
			<KeyboardAvoidingView style={{ flex: 1, }} enabled behavior="padding">
				<MyHeader title={type} handleBackPress={haneBackPress} />
				<FlatList
					data={[0]}
					showsVerticalScrollIndicator={false}
					ListHeaderComponent={headerViews()}
					contentContainerStyle={{ paddingBottom: 40 }}
					renderItem={() =>
						<>
							<View style={{ marginHorizontal: -10, height: "100%" }}>
								<FlatList
									horizontal
									ref={swiperRef}
									scrollEnabled={false}
									data={[...Array(4)]}
									renderItem={({ _, index }) =>
										index == 0 ? infoForms() :
											index == 1 ? authForms() :
												index == 2 ? licenceView() :
													index == 3 ? carForms() :
														null
									}
								/>
							</View>

						</>
					}
				/>
				<View style={{ paddingBottom: 10, paddingTop: 5 }}>
					<MyButton
						handlePress={() => currSwiper != 3 ? setCurrSwiper(currSwiper + 1) : navigation.goBack()}
						title={currSwiper == 3 ? "Submit" : "Next"}
						color={colors.primary}
					/>
				</View>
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
		title: "Licences",
		icon: icons.shield,
	},
	{
		title: "Car Info",
		icon: icons.car
	}
]


export default EditAddDriver
