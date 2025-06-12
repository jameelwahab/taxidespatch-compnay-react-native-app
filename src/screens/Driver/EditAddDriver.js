import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { Dimensions, Pressable, View, Platform, TouchableOpacity } from "react-native"
import { Description, Regular, Title } from "../../components/Typography";
import { Flex, Row } from "../../UIComponents/FlexViews";
import { IconButton, MyButton, formRatioBtn } from "../../components/Buttons";
import { colors, icons } from "../../utils";
import { FlatList } from "react-native"
import { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import MyInputs from "../../components/MyInputs";
import ImageUploader from "../../components/ImageUploader";
import useBackHandler from "../../hooks/useBackHandler";
import MyCalender from "../../components/MyCalender";
import dayjs from "dayjs";
import MyModalList from "../../components/MyModalList";
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView";

const width = Dimensions.get("screen").width

const EditAddDriver = ({ navigation, route }) => {
	const { type, item, index: headerIndex, profile, imgs } = route.params;
	const isEdit = type == "Edit" || type == "edit"
	const swiperRef = useRef(null)
	const [currSwiper, setCurrSwiper] = useState(isEdit ? headerIndex : 0)
	const ref_calender = useRef(null)
	const ref_car_selection = useRef(null)

	const { values, handleChange, handleBlur, setFieldValue } = useFormik({
		initialValues: {
			firstName: "", lastName: "", gender: "Male", dateofbirth: "", contactnumber: "", address: "",
			email: "", password: "",
			licenceID: "", licenceExpiry: "",
			modelname: "", modelyear: "", carnumber: "", seats: "", carType: "", insuranceid: "", insuranceExpiry: "", taxiID: "", taxiExpiry: "", motID: "", motExpiry: ""
		},
	})

	useEffect(() => {
		if (!isEdit) {
			swiperRef.current?.scrollToIndex({ index: currSwiper, animated: true })
		}
	}, [currSwiper])

	useEffect(() => {
		if (!isEdit) return
		item.map(el => {
			if (el.title == "Name") {
				setFieldValue("firstName", el.value.split(" ")[0])
				setFieldValue("lastName", el.value.split(" ")[1])
			}
			else {
				setFieldValue(el?.title?.toLowerCase().split(" ").join(""), el.value)
				if (!!el.key)
					setFieldValue(el.key, el.value)
			}
		})
	}, [route])



	const haneBackPress = () => {
		if (currSwiper == 0 || isEdit) {
			navigation.goBack()
			return true
		}
		else {
			setCurrSwiper(currSwiper - 1)
			return true
		}
	}

	useBackHandler(haneBackPress)

	const infoForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20 }}>
				<Title>Personal Info</Title>
				<Description>Please fill the driver personal information in belows fields.</Description>
				<View>
					<MyInputs
						label="First Name"
						value={values.firstName}
						placeholder="John"
						handleChange={handleChange('firstName')}
					/>
					<MyInputs
						label="Last Name"
						placeholder="Smith"
						value={values.lastName}
						handleChange={handleChange('lastName')}
					/>

					<ImageUploader style={{ marginTop: 10, marginBottom: 5 }} defaultImg={isEdit ? { uri: profile } : undefined} />

					{formRatioBtn({
						title: "Gender",
						list: ["Male", "Female"],
						selected: values.gender,
						handleSelect: (el) => setFieldValue("gender", el),
						style: { marginBottom: -5, }
					})}

					<MyCalender
						ref={ref_calender}
						onDateSelected={(date, type) => setFieldValue("dateofbirth", dayjs(date).format("DD-MM-YYYY"))}
					/>

					<MyInputs
						label="Date of Birth"
						placeholder="DD-MM-YYYY"
						value={values.dateofbirth}
						onPress={() => ref_calender.current.openModal(undefined, "birth")}
						rightIcon={() => icons.calendar()}
					/>
					<MyInputs
						label="Contact Number"
						placeholder="0101000661"
						isNumber={true}
						value={values.contactnumber}
						handleChange={handleChange('contactnumber')}
					/>
					<MyInputs
						label="Address"
						placeholder="Uk, London, Street 145"
						value={values.address}
						handleChange={handleChange('address')}
					/>

				</View>
			</View>
		)
	}

	const headerViews = () => {
		if (isEdit) return false
		return (
			<Row style={{ paddingTop: 10 }}>
				{headerList.map((el, index) =>
					<Row key={index} >
						<Pressable style={{ alignItems: 'center', justifyContent: 'center' }}>
							<IconButton
								handlePress={() => setCurrSwiper(index)}
								icon={() => currSwiper > index ? icons.check(colors.white, 14) : el.icon((currSwiper > index || index == currSwiper) ? colors.white : undefined, 16)}
								color={(currSwiper > index || index == currSwiper) ? colors.secondary : colors.lightBG}
								size={35}
							/>
							<Regular fontSize={11} fontFamily="s">{el.title}</Regular>
						</Pressable>
						{index != 3 && <View
							style={{
								width: width / (Platform.OS == "android" ? 6.6 : 5.6),
								backgroundColor: currSwiper - 1 == index ? undefined : (currSwiper > index ? colors.secondary : colors.lightBG),
								height: 5,
								borderRadius: 50,
								marginTop: 17,
								marginHorizontal: 3,
								overflow: 'hidden'
							}}
						>
							{currSwiper - 1 == index &&
								<Row>
									{[...Array(15)].map((_, index) => <View key={index} style={{ backgroundColor: colors.secondary, borderRadius: 50, width: 5, height: 5, marginRight: 5 }} />)}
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
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginBottom: 25, marginTop: isEdit ? 0 : 20 }}>
				<Title>Account Credentials</Title>
				<Description>Please Enter the email and password that driver would use to login into the app.</Description>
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
						placeholder=""
						value={values.password}
						handleChange={handleChange("password")}
						onBlur={handleBlur("password")}
						isPassword={true}
					/>
				</View>
			</View>
		)
	}

	const licenceView = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20, marginBottom: 25 }}>
				<Title>Licence Credentials</Title>
				<Description>{`Please fill the licences form that requir below. As it's import to know if the driver can drive`}</Description>
				<View style={{ marginTop: 0 }}>

					<MyInputs
						label="Licence"
						value={values.licenceID}
						handleChange={handleChange('licenceID')}
						placeholder=""
						style={{ width: "100%" }}
					/>

					<MyInputs
						label="Expiry Date"
						value={values.licenceExpiry}
						rightIcon={() =>
							<TouchableOpacity
								onPress={() => ref_calender.current.openModal(undefined, "birth")}
							>
								{icons.calendar()}
							</TouchableOpacity>
						}
						handleChange={handleChange('expiry')}
						placeholder="DD-MM-YYYY"
						style={{ width: "100%" }}
					/>

					<MyCalender
						ref={ref_calender}
						onDateSelected={(date) => setFieldValue("licenceExpiry", dayjs(date).format("DD-MM-YYYY"))}
					/>

					<ImageUploader label="Licence Front Image" style={{ marginVertical: 10 }} />
					<ImageUploader label="Licence Back Image" style={{ marginVertical: 10 }} />


				</View>

			</View>
		)
	}

	const carForms = () => {
		return (
			<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20, marginBottom: 50 }}>
				<View style={{ marginTop: 0 }}>
					<Title>Car information</Title>
					<Description>{`Please fill the car detail of the driver. It's would be nice to see if car is alright or not.`}</Description>

					<MyInputs
						label="Modal Name"
						value={values.modelname}
						placeholder="Toyota Supra"
						handleChange={handleChange('modelname')}
						style={{ width: "100%" }}
					/>


					<MyInputs
						label="Year"
						value={values.modelyear}
						isNumber={true}
						placeholder="2024"
						handleChange={handleChange('modelyear')}
						style={{ width: "100%" }}
					/>

					<MyInputs
						label="Registration Number"
						value={values.carnumber}
						handleChange={handleChange('carnumber')}
						style={{ width: "100%" }}
					/>

					<MyInputs
						label="Number of Seats"
						isNumber={true}
						value={values.seats}
						placeholder="2"
						handleChange={handleChange('seats')}
						style={{ width: "100%" }}
					/>

					<MyModalList
						list={["7-seater", "Saloon", "Executive"]}
						title="Please select the car type"
						ref={ref_car_selection}
						onSelected={(data) => setFieldValue("carType", data)}
					/>


					<MyInputs
						onPress={() => ref_car_selection.current.openModal()}
						label="Car type"
						enabled={false}
						rightIcon={icons.down2}
						value={values?.carType}
						placeholder="7 seater"
						style={{ width: "100%" }}
					/>



					<ImageUploader label="Car Images" style={{ marginVertical: 10 }}
						multiple={true}
						defaultImg={isEdit ? imgs : undefined}
					/>

					<View>
						<Title style={{ marginTop: 20, }}>Insurance information</Title>
						<Description>Car Insurance information is required to make sure the vechicle is not illegal</Description>
						<MyInputs
							label="ID"
							value={values.insuranceid}
							handleChange={handleChange('insuranceid')}
							style={{ width: "100%" }}
						/>

						<MyInputs
							label="Expiry Date"
							value={values.insuranceExpiry}
							handleChange={handleChange('insuranceExpiry')}
							placeholder="DD-MM-YYYY"
							style={{ width: "100%" }}
							rightIcon={() =>
								<TouchableOpacity
									onPress={() => ref_calender.current.openModal(undefined, 'insurExp')}
								>
									{icons.calendar()}
								</TouchableOpacity>
							}
						/>

						<ImageUploader label="Insurance Images" multiple={true} style={{ marginVertical: 10 }} />
					</View>

					<View>
						<Title style={{ marginTop: 20, }}>Taxi Licence</Title>
						<Description>{"Please provide the driver's taxi licence, so we can be sure that the driver can drive a taxi."}</Description>
						<MyInputs
							label="ID"
							value={values.licenceID}
							handleChange={handleChange('licenceID')}
							style={{ width: "100%" }}
						/>

						<MyInputs
							label="Expiry Date"
							value={values.licenceExpiry}
							handleChange={handleChange('licenceExpiry')}
							placeholder="DD-MM-YYYY"
							style={{ width: "100%" }}
							rightIcon={() =>
								<TouchableOpacity
									onPress={() => ref_calender.current.openModal(undefined, 'licenceExpiry')}
								>
									{icons.calendar()}
								</TouchableOpacity>
							}
						/>

						<ImageUploader label="Taxi Licence Image" multiple style={{ marginVertical: 10 }} />
					</View>


					<View>
						<Title style={{ marginTop: 20, }}>MOT information</Title>
						<Description>{"Car MOT is require to make sure your vehicle is alright and is ready for the customers"}</Description>
						<MyInputs
							label="ID"
							value={values.motID}
							handleChange={handleChange('motID')}
							style={{ width: "100%" }}
						/>

						<MyInputs
							label="Expiry Date"
							value={values.motExpiry}
							handleChange={handleChange('motExpiry')}
							placeholder="DD-MM-YYYY"
							style={{ width: "100%" }}
							rightIcon={() =>
								<TouchableOpacity
									onPress={() => ref_calender.current.openModal(undefined, 'motExp')}
								>
									{icons.calendar()}
								</TouchableOpacity>
							}
						/>

						<ImageUploader label="MOT Image" multiple style={{ marginVertical: 10 }} />
					</View>

					<MyCalender
						ref={ref_calender}
						onDateSelected={(date, type) => setFieldValue(type, dayjs(date).format("DD-MM-YYYY"))}
					/>

				</View>
			</View>
		)
	}


	return (
		<RootView>
			{/* <KeyboardAvoidingView style={{ flex: 1, }} enabled behavior="padding"> */}
			<MyHeader title={type} handleBackPress={haneBackPress} />
			<Flex flex={1}>
				<MyKeyboardAvoidingView noScrollView>
					<FlatList
						data={[0]}
						showsVerticalScrollIndicator={false}
						ListHeaderComponent={headerViews()}
						contentContainerStyle={{ paddingBottom: 40, }}
						renderItem={() =>
							<>
								<View style={{ marginHorizontal: -10, }}>
									<FlatList
										horizontal
										ref={swiperRef}
										scrollEnabled={false}
										showsHorizontalScrollIndicator={false}
										data={[...Array(4)]}
										renderItem={({ _ }) =>
											currSwiper == 0 ? infoForms() :
												currSwiper == 1 ? authForms() :
													currSwiper == 2 ? licenceView() :
														currSwiper == 3 ? carForms() : null
										}
									/>
								</View>

							</>
						}
					/>
					<View style={{ paddingBottom: 5, }}>
						<MyButton
							style={{ marginTop: 5 }}
							handlePress={() => (currSwiper != 3 && !isEdit) ? setCurrSwiper(currSwiper + 1) : navigation.goBack()}
							title={(currSwiper != 3 && !isEdit) ? "Next" : "Submit"}
						/>
					</View>
				</MyKeyboardAvoidingView>
			</Flex>
			{/* </KeyboardAvoidingView> */}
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
