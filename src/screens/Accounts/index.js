import { View, Text, TouchableHighlight, TouchableOpacity } from 'react-native'
import React from 'react'
import RootView from '../../components/RootView'
import { colors, icons } from '../../utils'
import { Heading, Regular } from '../../components/Typography'
import { Row } from '../../UIComponents/FlexViews'
import routes from '../../navigations/routes'

const Accounts = ({ navigation }) => {

	const headerView = () => {
		return (
			<View style={{ alignItems: "center", justifyContent: "center", marginTop: 100 }}>
				{icons.johnSmith(undefined, 90, 100)}
				<Heading>John Smith</Heading>
				<Regular>johnsmith@gmail.com</Regular>
			</View>
		)
	}
	const options = [
		{
			title: "Edit Profile",
			action: () => null,
		},
		{
			title: "Change Password",
			action: () => null,
		},
		{
			title: "Term of Use",
			action: () => null,
		},
		{
			title: "Privacy Policy",
			action: () => null,
		},
		{
			title: "Logout",
			isSepical: true,
			action: () => navigation.navigate(routes.login),
		}
	]


	const optionsView = () => {
		return (
			<View style={{ marginTop: 30 }}>
				{options.map((el, index) =>
					<TouchableOpacity
						onPress={el.action}
						style={{ padding: 15, backgroundColor: !el.isSepical ? colors.lightBG : colors.primary + '22', marginBottom: 10, borderRadius: 10 }}
						key={index}
					>
						<Row alignItems="center" justifyContent={!el.isSepical ? "space-between" : "center"}>
							<Regular fontFamily={!el.isSepical ? undefined : "B"} color={!el.isSepical ? undefined : colors.primary}>{el.title}</Regular>
							{!el.isSepical && icons.right()}
						</Row>
					</TouchableOpacity>
				)}
			</View>
		)
	}

	return (
		<RootView isInBottomTab>
			{headerView()}
			{optionsView()}
		</RootView>
	)
}


export default Accounts
