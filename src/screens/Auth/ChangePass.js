import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Description, Heading, Regular } from "../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import routes from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { CHANGE_PASSWORD } from "../../DAL"

const ChangePass = ({ navigation, route }) => {
	const { email } = route.params;
	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Reset your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View>

					<Formik
						initialValues={{ password: "", confirm_password: "" }}
						onSubmit={async (val) => {
							const res = await CHANGE_PASSWORD({ data: { ...val, email } })
							if (!!res && res.code == 200) {
								navigation.navigate(routes.login)
							}
						}}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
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

								<MyInputs
									label="Confirm Password"
									placeholder=""
									value={values?.confirm_password}
									handleChange={handleChange("confirm_password")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>


								<MyButton
									handlePress={handleSubmit}
									title="Reset"
									style={{ marginTop: 30, }}
									letterSpacing={3} />
							</View>}
					</Formik>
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
