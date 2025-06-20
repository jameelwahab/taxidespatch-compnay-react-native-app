import MyHeader from "../../../components/MyHeader"
import RootView from "../../../components/RootView"
import { Image, KeyboardAvoidingView, Pressable, View } from "react-native"
import { bucketUrl, colors, icons } from "../../../utils"
import { IconButton } from "../../../components/Buttons"
import { useEffect, useState } from "react"
import ImageSelector from "../../../components/ImageSelector"
import { MyButton } from "../../../components/Buttons"
import { useFormik } from "formik"
import MyInputs from "../../../components/MyInputs"
import MyKeyboardAvoidingView from "../../../components/MyKeyboardAvoidingView"
import { storage } from "../../../functions/mmkv"
import { Description, Title } from "../../../components/Typography"
import { object, string, } from "yup"
import { UPDATE_COMPANY_INFO, UPLOAD_SINGAL_IMAGE } from "../../../DAL"
import routes from "../../../navigations/routes"
import MyImage from "../../../components/MyImage"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"

const schema = object().shape({
	name: string()
		.min(5, "Name Should be at least 5 characters long")
		.max(29, "Company can't be more then 20 characters")
		.required("Please Enter the Company name"),
	email: string().email().required("Please enter the company email address"),
	contact_number: string().required("Please enter the company contact number"),
	address: string().required("Please enter the company address")
})

const EditProfile = ({ navigation }) => {
	const [showCameraModel, setShowCameraModel] = useState(false)
	const [loading, setLoading] = useState(false);

	const { values, handleChange, setFieldValue, errors, setErrors, touched, handleSubmit } = useFormik({
		initialValues: {
			logo: undefined,
			name: '',
			email: "johnsmith@gmail.com",
			contact_number: "",
			address: "watashi wa",
		},
		validationSchema: schema,
		onSubmit: async (val) => {
			setLoading(true)
			const img_res = values.logo == undefined || typeof values.logo == 'string' ? "true" : await uploadImg();
			if (typeof img_res == "string") {
				const res = await UPDATE_COMPANY_INFO({
					data: {
						email: val.email,
						name: val.name,
						contact_number: val.contact_number,
						address: val.address,
						logo: img_res == "true" ? "" : img_res,
					}
				})
				if (!!res && res.code == 200) {
					storage.delete("user")
					storage.set("user", JSON.stringify(res.company));
					navigation.navigate(routes.drawer, { route: routes.accounts })
				}
			}

			setLoading(false)
		}
	})

	const uploadImg = async () => {
		const file = new FormData()
		file.append("file", values.logo)
		return UPLOAD_SINGAL_IMAGE({ file })
			.then(res => res.path).catch(_ => undefined)
	}



	useEffect(() => {
		const user = JSON.parse(storage.getString("user"));
		for (const [key, value] of Object.entries(user)) {
			setFieldValue(key, value)
		}
	}, [])


	const headerView = () => {
		function imgCheck() {
			return typeof values.logo == "string" ? bucketUrl + values.logo : values.logo.uri
		}
		return (
			<View style={{ alignItems: "center", justifyContent: "center", marginTop: 20 }}>
				<View style={{ borderRadius: 100, }}>
					{!!values.logo ?
						<Pressable
						>
							<MyImage source={{ uri: imgCheck() }} style={{ height: 80, width: 80, }} imageStyle={{ borderRadius: 100 }} />
						</Pressable>
						:
						<View style={{ height: 80, width: 80, borderRadius: 100, backgroundColor: colors.secondary + '50', alignItems: 'center', justifyContent: 'center' }}>
							<Title fontSize={30}>{values.name[0]}</Title>
						</View>

					}
					<IconButton
						handlePress={() => setShowCameraModel(true)}
						icon={() => icons.edit2(undefined, 15)}
						color={colors.lightBG}
						style={{ position: "absolute", right: 0, bottom: 0 }} size={25}
					/>
				</View>
			</View>
		)
	}


	const formsView = () => {
		return (
			<View style={{}}>

				<MyInputs
					label="Name"
					placeholder="John Smith LTD"
					value={values.name}
					handleChange={handleChange('name')}
				/>
				{(!!errors.name && touched.name) &&
					<Description align="right" color={colors.tomato} style={{ marginTop: 5 }}>{errors.name}</Description>
				}

				<MyInputs
					label="Email"
					placeholder="johnsmith@gmail.com"
					value={values.email}
					handleChange={handleChange('email')}
				/>
				{(!!errors.email && touched.email) &&
					<Description align="right" color={colors.tomato} style={{ marginTop: 5 }}>{errors.email}</Description>
				}

				<MyInputs
					label="Contact Number"
					placeholder="0101000661"
					isNumber={true}
					value={values.contact_number}
					handleChange={handleChange('contact_number')}
				/>
				{(!!errors.contact_number && touched.contact_number) &&
					<Description align="right" color={colors.tomato} style={{ marginTop: 5 }}>{errors.contact_number}</Description>
				}
				<MyInputs
					label="Address"
					placeholder="Some place only you know"
					value={values.address}
					handleChange={handleChange('address')}
				/>
				{(!!errors.address && touched.address) &&
					<Description align="right" color={colors.tomato} style={{ marginTop: 5 }}>{errors.address}</Description>
				}
			</View>
		)
	}


	return (
		<RootView>
			<MyHeader title="Edit Profile" />
			<MyKeyboardAvoidingView>
				{headerView()}
				{formsView()}
				<MyButton
					loading={loading}
					title="Save"
					handlePress={handleSubmit}
				/>
				<ImageSelector
					isVisible={showCameraModel}
					closeModal={() => setShowCameraModel(false)}
					onImagePicked={(res) => {
						setFieldValue("logo", res)
					}}
				/>
			</MyKeyboardAvoidingView>
		</RootView>
	)
}

export default EditProfile
