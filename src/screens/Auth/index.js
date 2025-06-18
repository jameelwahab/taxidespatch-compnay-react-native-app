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
import { useDispatch } from "react-redux"
import { setUserAndToken } from "../../redux/reducers/userSlice"

let schemeLogin = object().shape({
	email: string().email("Please type the correct email").required("Please enter your email"),
	password: string().required("Please enter your password"),
})

const Login = ({ navigation }) => {
	const [loading, setLoading] = useState(false)
	const rotateAnimate = useAnimatedValue(0)
	const dispatch = useDispatch()

	const { values, handleChange, handleBlur, handleSubmit, errors } = useFormik({
		initialValues: { email: "", password: "" },
		onSubmit: async (val) => {
			const res = await LOGIN({ data: {type:1, email: val.email, password: val.password } });
			if (!!res && res?.code == 200) {
				
				storage.set("token", res.token)
				storage.set("user", JSON.stringify(res.user))
				dispatch(setUserAndToken({ user: res.user, token: res.token }))
				navigation.navigate(routes.drawer)
			}
		},
		validationSchema: schemeLogin,
	})



	const spin = rotateAnimate.interpolate({
		inputRange: [0, 1],
		outputRange: ['0deg', '360deg']
	})

	useEffect(() => {
		const token = storage.getString("token")
		if (!!token && token != 0) {
			navigation.navigate(routes.drawer)
		}
	}, [])

	useEffect(() => {
		Animated.loop(
			Animated.timing(
				rotateAnimate,
				{
					toValue: 1,
					duration: 1000,
					easing: Easing.linear,
					useNativeDriver: true
				}
			)
		).start();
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
						<Row alignItems="center" justifyContent="center">
							{!!errors &&
								<Regular align='center' color={colors.tomato}>
									{!!errors.email ? errors.email : errors.password}
								</Regular>
							}
						</Row>
						<MyInputs
							label="Email"
							value={values.email}
							handleChange={handleChange('email')}
							placeholder="Johnsmith@gmail.com"
							style={{ width: "100%" }}
						/>

						<MyInputs
							label="Password"
							placeholder="*******"
							value={values?.password}
							handleChange={handleChange("password")}
							onBlur={handleBlur("password")}
							isPassword={true}
						/>
						<Row justifyContent="flex-end">
							<TouchableOpacity
								hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
								onPress={() => navigation.navigate(routes.forgotPass)}
								style={{ marginTop: 10 }}>
								<Regular fontSize={12} fontFamily="s" color={colors.primary} >Forgot Password?</Regular>
							</TouchableOpacity>
						</Row>
						<MyButton
							disabled={loading}
							handlePress={handleSubmit}
							style={{ marginTop: 30, opacity: loading ? 0.8 : 1 }} letterSpacing={3}
							customView={() =>
								loading ?
									<Animated.View style={{ transform: [{ rotate: spin }] }}>
										{icons.loading(colors.white)}
									</Animated.View>
									:
									<Title
										color={colors.white}
									>LOGIN</Title>
							}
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
