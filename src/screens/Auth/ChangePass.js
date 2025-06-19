import { View, StyleSheet } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { IconButton, MyButton } from "../../components/Buttons"
import routes from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { CHANGE_PASSWORD } from "../../DAL"
import { object, ref, string } from 'yup'

const scheme = object().shape({
	password: string().required("Please enter the password"),
	confirm_password: string()
		.oneOf([ref("password")], "Password and confirm ins't the same")
		.required("Please enter the confirm password"),
})

const ChangePass = ({ navigation, route }) => {
	const { email } = route.params;

	const { values, handleChange, handleSubmit, handleBlur, touched, errors } = useFormik({
		initialValues: { password: "", confirm_password: "" },
		validationSchema: scheme,
		onSubmit: async (val) => {
			const res = await CHANGE_PASSWORD({ data: { ...val, email } })
			if (!!res && res.code == 200) {
				navigation.navigate(routes.login)
			}
		},
	})

	return (
		<RootView >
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
						/>
						{(!!errors.password && touched.password) &&
							<Regular color={colors.tomato}>
								{errors.password}
							</Regular>
						}
						<MyInputs
							label="Confirm Password"
							placeholder=""
							value={values?.confirm_password}
							handleChange={handleChange("confirm_password")}
							onBlur={handleBlur("password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>
						{(!!errors.confirm_password && touched.confirm_password) &&
							<Regular color={colors.tomato}>
								{errors.confirm_password}
							</Regular>
						}

						<MyButton
							handlePress={handleSubmit}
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

export default ChangePass
