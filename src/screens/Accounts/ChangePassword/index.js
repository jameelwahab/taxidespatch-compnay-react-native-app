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
import { useEffect, useState } from "react"
import { storage } from "../../../functions/mmkv"
import { CHANGE_PASSWORD } from "../../../DAL"

const ChangePassword = ({ navigation }) => {
	const [token, setToken] = useState("")
	useEffect(() => {
		setToken(storage.getString("token"))
	}, [])
	return (
		<RootView  >
			<MyHeader title="Change Password" />
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>
					<Formik
						initialValues={{ old_password: "", new_password: "", confirm_password: "" }}
						onSubmit={async (val) => {
							const res = await CHANGE_PASSWORD({ data: { ...val, logout_from: "all" }, token })
							if (!!res && res.code == 200) {
								storage.delete("token")
								navigation.navigate(routes.login)
							}
						}}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
							<View style={{ marginTop: 10 }}>

								<MyInputs
									label="Old Password"
									placeholder=""
									value={values?.old_password}
									handleChange={handleChange("old_password")}
									onBlur={handleBlur("old_password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>


								<MyInputs
									label="New Password"
									placeholder=""
									value={values?.new_password}
									handleChange={handleChange("new_password")}
									onBlur={handleBlur("new_password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>

								<MyInputs
									label="Confirm Password"
									placeholder=""
									value={values?.confirm_password}
									handleChange={handleChange("confirm_password")}
									onBlur={handleBlur("confirm_password")}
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
