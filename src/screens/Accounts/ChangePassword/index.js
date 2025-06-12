import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../../components/RootView"
import { Description, Heading, Regular } from "../../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../../components/MyInputs"
import { colors, icons } from "../../../utils"
import { MyButton } from "../../../components/Buttons"
import { Row } from "../../../UIComponents/FlexViews"
import routes from "../../../navigations/routes"
import MyKeyboardAvoidingView from "../../../components/MyKeyboardAvoidingView"
import MyHeader from "../../../components/MyHeader"

const ChangePassword = ({ navigation }) => {
	return (
		<RootView  >
			<MyHeader title="Change Password" />
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>
{/* 
					<View style={{ marginTop: 10 }}>
						<Heading fontSize={25} >
							Reset your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View> */}

					<Formik
						initialValues={{ email: "", password: "" }}
						onSubmit={() => navigation.goBack()}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
							<View style={{ marginTop: 10 }}>

								<MyInputs
									label="Old Password"
									placeholder="**********"
									value={values?.password}
									handleChange={handleChange("password")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>


								<MyInputs
									label="New Password"
									placeholder="**********"
									value={values?.password}
									handleChange={handleChange("password")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>

								<MyInputs
									label="Confirm Password"
									placeholder="**********"
									value={values?.password}
									handleChange={handleChange("password")}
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

export default ChangePassword
