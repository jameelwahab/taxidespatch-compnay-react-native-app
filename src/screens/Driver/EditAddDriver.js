import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { Dimensions, Pressable, View, Platform, TouchableOpacity, ScrollView } from "react-native"
import { Description, Regular, Title } from "../../components/Typography";
import { Flex, Row } from "../../UIComponents/FlexViews";
import { IconButton, MyButton, formRatioBtn } from "../../components/Buttons";
import { colors, icons } from "../../utils";
import { FlatList } from "react-native"
import { useEffect, useRef, useState } from "react";
import { Formik } from "formik";
import MyInputs from "../../components/MyInputs";
import ImageUploader from "../../components/ImageUploader";
import useBackHandler from "../../hooks/useBackHandler";
import MyCalender from "../../components/MyCalender";
import dayjs from "dayjs";
import MyModalList from "../../components/MyModalList";
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView";
import * as Yup from 'yup';
import PhoneInput from "../../components/PhoneInput";
import SwiperFlatList from "react-native-swiper-flatlist";
import { ADD_DRIVER, CAR_CATEGORIES, UPLOAD_MULTIPLE_IMAGE, UPLOAD_SINGAL_IMAGE } from "../../DAL";
import { showErrorToast, showSuccessToast } from "../../functions/showToast";


const width = Dimensions.get("screen").width

const EditAddDriver = ({ navigation, route }) => {
	const data = useRef({});
	const { type, item, index: headerIndex, profile, imgs } = route.params;
	const isEdit = type == "Edit" || type == "edit"
	const swiperRef = useRef(null)
	const ref_calender1 = useRef(null)
	const ref_calender2 = useRef(null)
	const ref_calender3 = useRef(null)
	const ref_car_selection = useRef(null)
	const [carCategoriesList, setCarCategoriesList] = useState([])
	const [currSwiper, setCurrSwiper] = useState(isEdit ? headerIndex : 0);
	const [loaders, setLoaders] = useState(false)



	const validationSchema = Yup.object().shape({
		firstName: Yup.string()
			.required('First name is required'),

		lastName: Yup.string()
			.required('Last name is required'),

		gender: Yup.string()
			.oneOf(['male', 'female'], 'Invalid gender')
			.required('Gender is required'),

		dateofbirth: Yup.date()
			.required('Date of birth is required')
			.max(new Date(), 'Date of birth cannot be in the future'),

		contactnumber: Yup.string()
			.required('Contact number is required')
			.matches(/^\d{10,15}$/, 'Contact number must be 10 to 15 digits'),

		address: Yup.string()
			.required('Address is required')
			.min(5, 'Address must be at least 5 characters'),
		profile: Yup.object().nullable(false).required("Profile Image is required").
			shape({
				uri: Yup.string()
					.required('Profile Image is required')
			})
	});

	const validationAuth = Yup.object().shape({
		email: Yup.string()
			.required('Email is required')
			.matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format'),

		password: Yup.string()
			.min(6, 'Password must be at least 6 characters')
			.max(25, 'Password must be less than 25 characters')
			.required('Password is required'),
	});

	const licenceAuth = Yup.object().shape({
		licenceID: Yup.string()
			.required('Licence ID is required'),

		licenceExpiry: Yup.date()
			.required('Licence expiry date is required'),

		licenceFrontImg: Yup.object().nullable(false).required("Licence Front Image is required").
			shape({
				uri: Yup.string()
					.required('Licence Front Image is required')
			}),
		licenceBackImg: Yup.object().nullable(false).required("Licence Back Image is required").
			shape({
				uri: Yup.string()
					.required('Licence Back Image is required')
			}),
		// .min(new Date(), 'Licence expiry date cannot be in the past'),
	});

	const carAuth = Yup.object().shape({
		brand: Yup.string()
			.required('Brand is required'),
		modelname: Yup.string()
			.required('Model name is required'),
		modelyear: Yup.string()
			.required('Model year is required'),
		carnumber: Yup.string()
			.required('Car registration number is required'),
		seats: Yup.number()
			.typeError('Seats must be a number')
			.required('Seats is required'),
		carType: Yup.object().nullable(false).required("Car type is required").
			shape({
				name: Yup.string().required('Car type is required'),
				_id: Yup.string().required('Car type is required')
			}),
		carImages: Yup.array()
			.of(
				Yup.object().shape({
					uri: Yup.string()
						.required('Car Images are required')
				})
			).min(1, 'Car Images are required')
			.required('Car Images are required')
			.required('Car Images are required'),
		insuranceid: Yup.string()
			.required('Insurance ID is required'),
		insuranceExpiry: Yup.date()
			.required('Insurance expiry date is required'),
		insuranceImges: Yup.array()
			.of(
				Yup.object().shape({
					uri: Yup.string()
						.required('Insurance Images are required')
				})
			).min(1, 'Insurance Images are required')
			.required('Insurance Images are required')
			.required('Insurance Images are required'),
		taxiID: Yup.string()
			.required('Taxi ID is required'),
		taxiExpiry: Yup.date()
			.required('Taxi expiry date is required'),
		taxiImages: Yup.array()
			.of(
				Yup.object().shape({
					uri: Yup.string()
						.required('Taxi Images are required')
				})
			).min(1, 'Taxi Images are required')
			.required('Taxi Images are required')
			.required('Taxi Images are required'),
		motID: Yup.string()
			.required('MOT ID is required'),
		motExpiry: Yup.date()
			.required('MOT expiry date is required'),
		motImages: Yup.array()
			.of(
				Yup.object().shape({
					uri: Yup.string()
						.required('MOT Images are required')
				})
			).min(1, 'MOT Images are required')
	});


	const getCarCategories = async () => {
		let res = await CAR_CATEGORIES({ navigation });
		if (res.code == 200) {
			setCarCategoriesList(res.vehicle_categories)
		}
	}

	useEffect(() => {
		getCarCategories()
	}, [])


	const handleSubmitData = async () => {
		try {

			let arr = [];
			let fd = new FormData()
			fd.append("file", data.current.profile)
			arr.push(UPLOAD_SINGAL_IMAGE({ file: fd, navigation }))

			let fd1 = new FormData()
			fd1.append("file", data.current.licenceFrontImg)
			arr.push(UPLOAD_SINGAL_IMAGE({ file: fd1, navigation }))


			let fd2 = new FormData()
			fd2.append("file", data.current.licenceBackImg)
			arr.push(UPLOAD_SINGAL_IMAGE({ file: fd2, navigation }))


			let fd3 = new FormData();
			data.current.carImages.forEach(el => {
				fd3.append("file", el)
			})
			arr.push(UPLOAD_MULTIPLE_IMAGE({ file: fd3, navigation }))


			let fd4 = new FormData();
			data.current.insuranceImges.forEach(el => {
				fd4.append("file", el)
			})
			arr.push(UPLOAD_MULTIPLE_IMAGE({ file: fd4, navigation }))


			let fd5 = new FormData();
			data.current.taxiImages.forEach(el => {
				fd5.append("file", el)
			})
			arr.push(UPLOAD_MULTIPLE_IMAGE({ file: fd5, navigation }))



			let fd6 = new FormData();
			data.current.motImages.forEach(el => {
				fd6.append("file", el)
			})
			arr.push(UPLOAD_MULTIPLE_IMAGE({ file: fd6, navigation }))

			let uploadedImages = await Promise.all(arr);
			// console.log(uploadedImages, "uploadedImages")

			console.log(data.current, "data.current")

			let obj = {
				first_name: data.current.firstName,
				last_name: data.current.lastName,
				date_of_birth: dayjs(data.current.dateofbirth, "DD-MM-YYYY").format("YYYY-MM-DD"),
				contact_number: data.current.contactnumber,
				address: data.current.address,
				image: uploadedImages[0]?.path,
				gender: data.current.gender,
				email: data.current.email,
				password: data.current.password,
				licence_no: data.current.licenceID,
				licence_expiry_date: dayjs(data.current.licenceExpiry, "DD-MM-YYYY").format("YYYY-MM-DD"),
				licence_front_image: uploadedImages[1]?.path,
				licence_back_image: uploadedImages[2]?.path,
				status: true,
				vehicle_info: {
					status: true,
					make: data.current.brand,
					model: data.current.modelyear,
					variant: data.current.modelname,
					// year: data.current.modelyear,
					plate_number: data.current.carnumber,
					vehicle_category_id: data.current.carType._id,
					number_of_seats: data.current.seats,
					images: uploadedImages[3]?.path,
					insurance_info: {
						insurance_id: data.current.insuranceid,
						insurance_expiry_date: dayjs(data.current.insuranceExpiry, "DD-MM-YYYY").format("YYYY-MM-DD"),
						insurance_documents: uploadedImages[4]?.path,
					},
					mot_info: {
						mot_id: data.current.motID,
						mot_expiry_date: dayjs(data.current.motExpiry, "DD-MM-YYYY").format("YYYY-MM-DD"),
						mot_documents: uploadedImages[5]?.path,
					},
					taxi_licence_info: {
						licence_id: data.current.taxiID,
						licence_expiry_date: dayjs(data.current.taxiExpiry, "DD-MM-YYYY").format("YYYY-MM-DD"),
						licence_documents: uploadedImages[6].path,
					},
				},

			}

			let resp = await ADD_DRIVER({ data: obj, navigation })
			if (resp.code == 200) {
				showSuccessToast("Driver added successfully")
				navigation.goBack()
			} else {

			}

		} catch (error) {
			showErrorToast(error.message)
		}

	}



	const handleSubmit = (values) => {
		data.current = { ...data.current, ...values }
		try {
			let index = swiperRef?.current?.getCurrentIndex();
			if (currSwiper < 3) {
				swiperRef.current?.scrollToIndex({ index: index + 1, animated: true })
			} else {
				handleSubmitData()
			}
		} catch (error) {

		}

	}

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
			swiperRef.current?.scrollToIndex({ index: currSwiper - 1, animated: true })
			return true
		}
	}

	useBackHandler(haneBackPress)

	const infoForms = () => {
		return (
			<MyKeyboardAvoidingView keyboardVerticalOffset={75}>
				<Formik
					initialValues={{ firstName: "", lastName: "", gender: "male", dateofbirth: "", contactnumber: "", address: "", profile: null, }}
					validationSchema={validationSchema}
					onSubmit={handleSubmit}
				>
					{({ handleSubmit, values, errors, handleChange, touched, setFieldValue }) => {
						return (
							<View style={{ width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20 }}>
								<Title>Personal Info</Title>
								<Description>Please fill the driver personal information in belows fields.</Description>
								<View>
									{console.log(values, "values")}
									<MyInputs
										label="First Name"
										value={values.firstName}
										placeholder="John"
										handleChange={handleChange('firstName')}
										showError={touched.firstName && errors.firstName}
										errorMessage={errors.firstName}
									/>
									<MyInputs
										label="Last Name"
										placeholder="Smith"
										value={values.lastName}
										handleChange={handleChange('lastName')}
										showError={touched.lastName && errors.lastName}
										errorMessage={errors.lastName}
									/>
									{console.log(errors, "errors")}
									<ImageUploader
										style={{ marginTop: 10, marginBottom: 5 }}
										defaultImg={isEdit ? { uri: profile } : undefined}
										onImageSelected={(img) => setFieldValue("profile", img)}
										showError={touched.profile && errors.profile}
										errorMessage={errors.profile}
									/>

									{formRatioBtn({
										title: "Gender",
										list: ["male", "female"],
										selected: values.gender,
										handleSelect: (el) => setFieldValue("gender", el),
										style: { marginBottom: -5, }
									})}


									<MyCalender
										ref={ref_calender1}
										onDateSelected={(date, type) => {
											setFieldValue("dateofbirth", dayjs(date).format("DD-MM-YYYY"))
										}}
									/>

									<MyInputs
										label="Date of Birth"
										placeholder="DD-MM-YYYY"
										value={values.dateofbirth}
										onPress={() => ref_calender1.current.openModal(values.dateofbirth, "dateofbirth")}
										rightIcon={() => icons.calendar()}
										showError={touched.dateofbirth && errors.dateofbirth}
										errorMessage={errors.dateofbirth}
									/>


									<PhoneInput
										label="Contact Number"
										placeholder="0101000661"
										isNumber={true}
										value={values.contactnumber}
										handleChange={handleChange('contactnumber')}
										showError={touched.contactnumber && errors.contactnumber}
										errorMessage={errors.contactnumber}
									/>
									<MyInputs
										label="Address"
										placeholder="Uk, London, Street 145"
										value={values.address}
										handleChange={handleChange('address')}
										showError={touched.address && errors.address}
										errorMessage={errors.address}
									/>



								</View>
								<MyButton
									style={{ marginTop: 15 }}
									handlePress={handleSubmit}
									title={(currSwiper != 3 && !isEdit) ? "Next" : "Submit"}
								/>
							</View>
						)
					}
					}
				</Formik>
			</MyKeyboardAvoidingView>
		)
	}

	const headerViews = () => {
		if (isEdit) return false

		let curIndex = currSwiper;

		return (
			<Row paddingHorizontal={10} style={{ paddingTop: 20 }}>
				{headerList.map((el, index) =>
					<Row key={index} >
						<Pressable style={{ alignItems: 'center', justifyContent: 'center' }}>
							<IconButton
								handlePress={() => swiperRef?.current?.scrollToIndex({ index: index, animated: true })}
								icon={() => curIndex > index ? icons.check(colors.white, 14) : el.icon((curIndex > index || index == curIndex) ? colors.white : undefined, 16)}
								color={(curIndex > index || index == curIndex) ? colors.secondary : colors.lightBG}
								size={35}
							/>
							<Regular fontSize={11} fontFamily="s">{el.title}</Regular>
						</Pressable>
						{index != 3 && <View
							style={{
								width: width / (Platform.OS == "android" ? 6.6 : 5.6),
								backgroundColor: curIndex - 1 == index ? undefined : (curIndex > index ? colors.secondary : colors.lightBG),
								height: 5,
								borderRadius: 50,
								marginTop: 17,
								marginHorizontal: 3,
								overflow: 'hidden'
							}}
						>
							{curIndex - 1 == index &&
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
			<MyKeyboardAvoidingView keyboardVerticalOffset={75}>
				<Formik
					initialValues={{ email: "", password: "", }}
					validationSchema={validationAuth}
					onSubmit={(values) => handleSubmit(values)}	>
					{({ handleSubmit, values, errors, handleChange, handleBlur, touched }) => {
						return (
							<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginBottom: 25, marginTop: isEdit ? 0 : 20 }}>
								<Title>Account Credentials</Title>
								<Description>Please Enter the email and password that driver would use to login into the app.</Description>
								<View style={{ marginTop: 10 }}>
									{console.log(errors, "errors 1212112")}
									{console.log(values, "values 12121")}
									<MyInputs
										label="Email"
										value={values.email}
										handleChange={handleChange('email')}
										placeholder="Johnsmith@gmail.com"
										style={{ width: "100%" }}
										showError={touched.email && errors.email}
										errorMessage={errors.email}
									/>

									<MyInputs
										label="Password"
										placeholder=""
										value={values.password}
										handleChange={handleChange("password")}
										onBlur={handleBlur("password")}
										isPassword={true}
										showError={touched.password && errors.password}
										errorMessage={errors.password}
									/>
								</View>
								<MyButton
									style={{ marginTop: 15 }}
									handlePress={handleSubmit}
									title={(currSwiper != 3 && !isEdit) ? "Next" : "Submit"}
								/>
							</View>
						)
					}}

				</Formik>
			</MyKeyboardAvoidingView>
		)
	}

	const licenceView = () => {
		return (
			<MyKeyboardAvoidingView keyboardVerticalOffset={75}>
				<Formik
					initialValues={{ licenceID: "", licenceExpiry: "", licenceFrontImg: null, licenceBackImg: null, }}
					validationSchema={licenceAuth}
					onSubmit={handleSubmit}	>
					{({ handleSubmit, values, errors, setFieldValue, handleChange, touched }) => {
						return (
							<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20, marginBottom: 25 }}>
								<Title>Licence Credentials</Title>
								<Description>{`Please fill the licences form that requir below. As it's import to know if the driver can drive`}</Description>
								<View style={{ marginTop: 0 }}>

									<MyInputs
										label="Licence Number"
										value={values.licenceID}
										handleChange={handleChange('licenceID')}
										placeholder=""
										style={{ width: "100%" }}
										showError={touched.licenceID && errors.licenceID}
										errorMessage={errors.licenceID}
									/>

									<MyInputs
										label="Expiry Date"
										value={values.licenceExpiry}
										onPress={() => ref_calender2.current.openModal(values.licenceExpiry, "licenceExpiry")}
										rightIcon={() => icons.calendar()}
										handleChange={handleChange('expiry')}
										placeholder="DD-MM-YYYY"
										style={{ width: "100%" }}
										showError={touched.licenceExpiry && errors.licenceExpiry}
										errorMessage={errors.licenceExpiry}
									/>



									<ImageUploader
										label="Licence Front Image"
										style={{ marginVertical: 10 }}
										onImageSelected={(img) => setFieldValue("licenceFrontImg", img)}
										showError={touched.licenceFrontImg && errors.licenceFrontImg}
										errorMessage={errors.licenceFrontImg}
									/>

									<ImageUploader label="Licence Back Image" style={{ marginVertical: 10 }}
										onImageSelected={(img) => setFieldValue("licenceBackImg", img)}
										showError={touched.licenceBackImg && errors.licenceBackImg}
										errorMessage={errors.licenceBackImg}
									/>

									<MyCalender
										ref={ref_calender2}
										onDateSelected={(date, type) => {
											setFieldValue(type, dayjs(date).format("DD-MM-YYYY"))
										}}
									/>


									<MyButton
										style={{ marginTop: 15 }}
										handlePress={handleSubmit}
										title={(currSwiper != 3 && !isEdit) ? "Next" : "Submit"}
									/>
								</View>

							</View>
						)
					}}
				</Formik>
			</MyKeyboardAvoidingView>
		)
	}

	const carForms = () => {
		return (
			<MyKeyboardAvoidingView keyboardVerticalOffset={75}>
				<Formik
					initialValues={{ brand: "", modelname: "", modelyear: "", carnumber: "", seats: "", carType: "", carImages: [], insuranceid: "", insuranceExpiry: "", insuranceImges: [], taxiID: "", taxiExpiry: "", taxiImages: [], motID: "", motExpiry: "", motImages: [] }}
					validationSchema={carAuth}
					onSubmit={handleSubmit}	>
					{({ handleSubmit, values, errors, setFieldValue, handleBlur, handleChange, touched }) => {

						return (
							<View style={{ flex: 1, width: width, paddingHorizontal: 10, marginTop: isEdit ? 0 : 20, marginBottom: 50 }}>
								<View style={{ marginTop: 0 }}>
									<Title>Car information</Title>
									<Description>{`Please fill the car detail of the driver. It's would be nice to see if car is alright or not.`}</Description>

									<Row>
										<Flex flex={1}>
											<MyInputs
												label="Car Brand"
												value={values.brand}
												placeholder="Toyota"
												handleChange={handleChange('brand')}
												style={{ width: "100%" }}
												showError={touched.brand && errors.brand}
												errorMessage={errors.brand}
											/>
										</Flex>
										<Flex flex={1} ml={10}>
											<MyInputs
												label="Car Model"
												value={values.modelname}
												placeholder="Supra"
												handleChange={handleChange('modelname')}
												style={{ width: "100%" }}
												showError={touched.modelname && errors.modelname}
												errorMessage={errors.modelname}
											/>
										</Flex>
									</Row>


									<MyInputs
										label="Year"
										value={values.modelyear}
										isNumber={true}
										placeholder="2024"
										handleChange={handleChange('modelyear')}
										style={{ width: "100%" }}
										showError={touched.modelyear && errors.modelyear}
										errorMessage={errors.modelyear}
									/>



									<MyInputs
										label="Registration Number"
										value={values.carnumber}
										handleChange={handleChange('carnumber')}
										style={{ width: "100%" }}
										showError={touched.carnumber && errors.carnumber}
										errorMessage={errors.carnumber}
									/>


									<MyInputs
										onPress={() => ref_car_selection.current.openModal()}
										label="Car type"
										enabled={false}
										rightIcon={icons.down2}
										value={values?.carType?.name}
										placeholder="7 seater"
										style={{ width: "100%" }}
										showError={touched.carType && errors.carType}
										errorMessage={errors.carType}
									/>

									<MyInputs
										label="Number of Seats"
										isNumber={true}
										value={values.seats}
										placeholder="2"
										handleChange={handleChange('seats')}
										style={{ width: "100%" }}
										showError={touched.seats && errors.seats}
										errorMessage={errors.seats}
									/>



									<MyModalList
										list={carCategoriesList}
										title="Please select the car type"
										ref={ref_car_selection}
										onSelected={(data) => setFieldValue("carType", data)}
										showError={touched.carType && errors.carType}
										errorMessage={errors.carType}
									/>







									<ImageUploader label="Car Images" style={{ marginVertical: 10 }}
										multiple={true}
										onImageSelected={(img) => setFieldValue("carImages", img)}
										showError={touched.carImages && errors.carImages}
										errorMessage={errors.carImages}
									/>

									<View>
										<Title style={{ marginTop: 20, }}>Insurance information</Title>
										<Description>Car Insurance information is required to make sure the vechicle is not illegal</Description>
										<MyInputs
											label="ID"
											value={values.insuranceid}
											handleChange={handleChange('insuranceid')}
											style={{ width: "100%" }}
											showError={touched.insuranceid && errors.insuranceid}
											errorMessage={errors.insuranceid}
										/>

										<MyInputs
											label="Expiry Date"
											value={values.insuranceExpiry}
											handleChange={handleChange('insuranceExpiry')}
											placeholder="DD-MM-YYYY"
											style={{ width: "100%" }}
											onPress={() => ref_calender3.current.openModal(values.insuranceExpiry, 'insuranceExpiry')}
											rightIcon={() => icons.calendar()}
											showError={touched.insuranceExpiry && errors.insuranceExpiry}
											errorMessage={errors.insuranceExpiry}
										/>

										<ImageUploader label="Insurance Images" multiple={true} style={{ marginVertical: 10 }}
											onImageSelected={(img) => setFieldValue("insuranceImges", img)}
											showError={touched.insuranceImges && errors.insuranceImges}
											errorMessage={errors.insuranceImges}
										/>
									</View>

									<View>
										<Title style={{ marginTop: 20, }}>Taxi Licence</Title>
										<Description>{"Please provide the driver's taxi licence, so we can be sure that the driver can drive a taxi."}</Description>
										<MyInputs
											label="ID"
											value={values.taxiID}
											handleChange={handleChange('taxiID')}
											style={{ width: "100%" }}
											showError={touched.taxiID && errors.taxiID}
											errorMessage={errors.taxiID}
										/>

										<MyInputs
											label="Expiry Date"
											value={values.taxiExpiry}
											handleChange={handleChange('taxiImamges')}
											placeholder="DD-MM-YYYY"
											style={{ width: "100%" }}
											onPress={() => ref_calender3.current.openModal(values.taxiExpiry, 'taxiExpiry')}
											rightIcon={() => icons.calendar()}
											showError={touched.taxiExpiry && errors.taxiExpiry}
											errorMessage={errors.taxiExpiry}
										/>

										<ImageUploader label="Taxi Licence Image" multiple style={{ marginVertical: 10 }}
											onImageSelected={(img) => setFieldValue("taxiImages", img)}
											showError={touched.taxiImages && errors.taxiImages}
											errorMessage={errors.taxiImages}
										/>
									</View>


									<View>
										<Title style={{ marginTop: 20, }}>MOT information</Title>
										<Description>{"Car MOT is require to make sure your vehicle is alright and is ready for the customers"}</Description>
										<MyInputs
											label="ID"
											value={values.motID}
											handleChange={handleChange('motID')}
											style={{ width: "100%" }}
											showError={touched.motID && errors.motID}
											errorMessage={errors.motID}
										/>

										<MyInputs
											label="Expiry Date"
											value={values.motExpiry}
											handleChange={handleChange('motExpiry')}
											placeholder="DD-MM-YYYY"
											style={{ width: "100%" }}
											onPress={() => ref_calender3.current.openModal(values.motExpiry, 'motExpiry')}
											rightIcon={() => icons.calendar()}
											showError={touched.motExpiry && errors.motExpiry}
											errorMessage={errors.motExpiry}
										/>

										<ImageUploader label="MOT Image" multiple style={{ marginVertical: 10 }}
											onImageSelected={(img) => setFieldValue("motImages", img)}
											showError={touched.motImages && errors.motImages}
											errorMessage={errors.motImages}
										/>
									</View>

									<MyButton
										style={{ marginTop: 15 }}
										handlePress={handleSubmit}
										title={(currSwiper != 3 && !isEdit) ? "Next" : "Submit"}
									/>

									<MyCalender
										ref={ref_calender3}
										onDateSelected={(date, type) => setFieldValue(type, dayjs(date).format("DD-MM-YYYY"))}
									/>

								</View>
							</View>)
					}}
				</Formik>
			</MyKeyboardAvoidingView>
		)
	}


	return (
		<RootView paddingHorizontal={0}>
			{/* <KeyboardAvoidingView style={{ flex: 1, }} enabled behavior="padding"> */}
			<Flex ph={10}>
				<MyHeader title={type} handleBackPress={haneBackPress} />
			</Flex>
			<Flex flex={1}>
				{/* <MyKeyboardAvoidingView noScrollView> */}

				{headerViews()}
				<View style={{ flex: 1 }}>
					<SwiperFlatList
						horizontal
						ref={swiperRef}
						scrollEnabled={false}
						// index={3}
						onChangeIndex={({ index }) => {
							// console.log(index,"cascno")
							setCurrSwiper(index)
						}}
						showsHorizontalScrollIndicator={false}
					>
						{infoForms()}
						{authForms()}
						{licenceView()}
						{carForms()}
					</SwiperFlatList>
				</View>


				{/* </MyKeyboardAvoidingView> */}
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
