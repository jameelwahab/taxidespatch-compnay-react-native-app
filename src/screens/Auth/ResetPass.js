import { View, StyleSheet } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { IconButton, MyButton } from "../../components/Buttons"
import routes from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { RESET_PASSWORD } from "../../DAL"
import { object, ref, string } from 'yup'
import { useState } from "react"

const scheme = object().shape({
	password: string().required("Please enter the password"),
	confirm_password: string()
		.oneOf([ref("password")], "Password and confirm ins't the same")
		.required("Please enter the confirm password"),
})

const ResetPass = ({ navigation, route }) => {
	const { email } = route.params;
	const [loading, setLoading] = useState(false)
	const { values, handleChange, handleSubmit, handleBlur, touched, errors } = useFormik({
		initialValues: { password: "", confirm_password: "" },
		validationSchema: scheme,
		onSubmit: async (val) => {
			setLoading(true)
			try {
				const res = await RESET_PASSWORD({ data: { ...val, email } })
				if (!!res && res.code == 200) {
					navigation.navigate(routes.login)
				}
			}
			catch (e) {
				console.log(e, "rest")
			}
			setLoading(false)
		},
	})

	return (
		<RootView backgroundColor={colors.lightBG} statusColor={colors.lightBG} barStyle="dark-content" >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<IconButton
						style={{ marginTop: 15 }}
						icon={icons.back}
						color={colors.lightBG}
						handlePress={() => navigation.goBack()}
					/>

					<View style={{ alignItems: 'center', paddingTop: "15%" }}>
						<Heading fontSize={25} >
							Reset your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View>

					<View style={{ marginTop: 10 }}>

						<MyInputs
							label="Password"
							placeholder=""
							value={values?.password}
							handleChange={handleChange("password")}
							onBlur={handleBlur("password")}
							style={{ width: "100%" }}
							isPassword={true}
							showError={!!errors.password && touched.password}
							errorMessage={errors.password}
						/>

						<MyInputs
							label="Confirm Password"
							placeholder=""
							value={values?.confirm_password}
							handleChange={handleChange("confirm_password")}
							onBlur={handleBlur("password")}
							style={{ width: "100%" }}
							isPassword={true}
							showError={!!errors.confirm_password && touched.confirm_password}
							errorMessage={errors.confirm_password}
						/>


						<MyButton
							handlePress={handleSubmit}
							loading={loading}
							title="Reset"
							style={{ marginTop: 30, }}
							letterSpacing={3} />
					</View>
				</View >
			</MyKeyboardAvoidingView>
		</RootView >
	)
}

const __styles = StyleSheet.create({
	container: {

	}
})

export default ResetPass
