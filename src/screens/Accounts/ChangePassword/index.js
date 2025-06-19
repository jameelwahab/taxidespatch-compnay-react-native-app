import { View, StyleSheet } from "react-native"
import RootView from "../../../components/RootView"
import { Formik, useFormik } from "formik"
import MyInputs from "../../../components/MyInputs"
import { IconButton, MyButton } from "../../../components/Buttons"
import routes from "../../../navigations/routes"
import MyKeyboardAvoidingView from "../../../components/MyKeyboardAvoidingView"
import MyHeader from "../../../components/MyHeader"
import { storage } from "../../../functions/mmkv"
import { CHANGE_PASSWORD } from "../../../DAL"
import { string, object, ref } from "yup"
import { Regular } from "../../../components/Typography"
import { colors, icons } from "../../../utils"

const scheme = object().shape({
	old_password: string().required("Please enter your old password"),
	new_password: string()
		.notOneOf([ref("old_password")], "New password should not be same as old one")
		.required("Please enter your new password"),
	confirm_password: string()
		.oneOf([ref("new_password")], "Password and confirm password is not matching")
		.required("Please enter the confirm password"),
})

const ChangePassword = ({ navigation }) => {
	const { values, handleChange, handleSubmit, handleBlur, touched, errors } = useFormik({
		initialValues: { old_password: "", new_password: "", confirm_password: "" },
		onSubmit: async (val) => {
			const res = await CHANGE_PASSWORD({ data: { ...val, logout_from: "all" } })
			if (!!res && res.code == 200) {
				storage.delete("token")
				navigation.navigate(routes.login)
			}
		},
		validationSchema: scheme,
	})

	return (
		<RootView  >
			<MyHeader title="Change Password" />
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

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
						{(!!errors.old_password && touched.old_password) &&
							<Regular color={colors.tomato}>
								{errors.old_password}
							</Regular>
						}

						<MyInputs
							label="New Password"
							placeholder=""
							value={values?.new_password}
							handleChange={handleChange("new_password")}
							onBlur={handleBlur("new_password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>
						{(!!errors.new_password && touched.new_password) &&
							<Regular color={colors.tomato}>
								{errors.new_password}
							</Regular>
						}

						<MyInputs
							label="Confirm Password"
							placeholder=""
							value={values?.confirm_password}
							handleChange={handleChange("confirm_password")}
							onBlur={handleBlur("confirm_password")}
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

export default ChangePassword
