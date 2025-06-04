import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Description, Heading, Regular } from "../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import routes from "../../navigations/routes"

const Login = ({ navigation }) => {
	return (
		<RootView >
			<View style={__styles.container}>

				<View style={{ alignItems: 'center', }}>
					<Heading fontSize={25} >
						Welcome To Bit Track
					</Heading>
					<Regular color={colors.icon} fontFamily='m'>
						Please enter your credentials
					</Regular>
				</View>

				<Formik
					initialValues={{ email: "", password: "" }}
					onSubmit={() => navigation.navigate(routes.drawer)}
				>
					{({ values, handleChange, handleSubmit, handleBlur }) =>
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
								value={values?.password}
								handleChange={handleChange("password")}
								onBlur={handleBlur("password")}
								isPassword={true}
							/>
							<Row justifyContent="flex-end">
								<TouchableOpacity
									onPress={() => navigation.navigate(routes.forgotPass)}
									style={{ marginTop: 5 }}>
									<Regular fontSize={12} fontFamily="s" color={colors.primary} >Forget Password?</Regular>
								</TouchableOpacity>
							</Row>
							<MyButton
								handlePress={handleSubmit}
								title="LOGIN" style={{ marginTop: 30, }} letterSpacing={3} />
						</View>}
				</Formik>
			</View >
		</RootView >
	)
}

const __styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center'
	}
})

export default Login
