import { View, StyleSheet, TouchableOpacity, Animated, useAnimatedValue, Easing } from "react-native"
import RootView from "../../components/RootView"
import { Description, Heading, Regular, Title } from "../../components/Typography"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import routes from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { useEffect, useState } from "react"
import { useFormik } from "formik"
import { object, string } from "yup"
import { LOGIN } from "../../DAL"
import { storage } from "../../functions/mmkv"
import { isValidEmail } from "../../functions/isValidEmail"
import { setUserAndToken } from "../../redux/reducers/userSlice"
import { useDispatch } from "react-redux"

let schemeLogin = object().shape({
	email: string().test(
		'is-valid-email',
		'Please enter a valid email',
		(value) => {
			if (!value) return false;
			return isValidEmail(value);
		},
	),
	password: string().required("Please enter your password"),
})

const Login = ({ navigation }) => {
	const [loading, setLoading] = useState(false)
	const dispatch = useDispatch()

	const { values, handleChange, handleBlur, handleSubmit, errors, touched, setFieldError } = useFormik({
		initialValues: { email: "", password: "" },
		onSubmit: async (val) => {
			setLoading(true)
			const res = await LOGIN({ data: { type: 1, email: val.email.toLowerCase(), password: val.password } });
			if (!!res && res?.code == 200) {
				storage.set("token", res.token)
				storage.set("user", JSON.stringify(res.user))
				dispatch(setUserAndToken({user:res.user,token:res.token}	))
				navigation.reset({
					routes: [{ name: routes.drawer }],
					index: 0,
				})
				setLoading(false)
			}
			else {
				setLoading(false)
			}
		},
		validationSchema: schemeLogin,
	})


	useEffect(() => {
		const token = storage.getString("token")
		if (!!token && token != "") {
			navigation.navigate(routes.drawer)
		}
	}, [])


	return (
		<RootView barStyle="light-content">
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Welcome To CabBee
						</Heading>
					</View>

					<View style={{ marginTop: 10 }}>
						<MyInputs
							label="Email"
							value={values.email}
							handleChange={handleChange('email')}
							placeholder="Johnsmith@gmail.com"
							style={{ width: "100%" }}
							showError={!!errors.email && touched.email}
							errorMessage={errors.email}
						/>

						

						<MyInputs
							label="Password"
							placeholder="*******"
							value={values?.password}
							handleChange={handleChange("password")}
							onBlur={handleBlur("password")}
							isPassword={true}
							showError={!!errors.password && touched.password}
							errorMessage={errors.password}
						/>

					

						<Row justifyContent="flex-end">
							<TouchableOpacity
								hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
								onPress={() => navigation.navigate(routes.resetPass,{email:values.email})}
								style={{ marginTop: 10 }}>
								<Regular fontSize={12} fontFamily="s" color={colors.primary} >Forgot Password?</Regular>
							</TouchableOpacity>
						</Row>
						<MyButton
							loading={loading}
							handlePress={handleSubmit}
							style={{ marginTop: 30 }} letterSpacing={3}
							title="LOGIN"
						/>
					</View>
				</View >
			</MyKeyboardAvoidingView>
		</RootView >
	)
}

const __styles = StyleSheet.create({
	container: {
		// alignItems: 'center',
		// justifyContent: 'center'
	}
})

export default Login
