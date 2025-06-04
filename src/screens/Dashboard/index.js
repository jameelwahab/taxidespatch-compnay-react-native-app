import { Pressable, TouchableOpacity, View } from "react-native"
import RootView from "../../components/RootView"
import { colors, icons } from "../../utils"
import { Row } from "../../UIComponents/FlexViews"
import { IconButton } from "../../components/Buttons"
import { Description, Heading, Regular, Title } from "../../components/Typography"
import routes from "../../navigations/routes"

const Dashboard = ({ navigation }) => {

	const headerView = () => {
		return (
			<View style={{ paddingVertical: 20 }}>
				<Row alignItems="center">
					<Heading style={{ marginLeft: 10 }}>John Smith</Heading>
					<View style={{ flex: 1 }} />
					<IconButton
						handlePress={() => navigation.navigate(routes.notification)}
						icon={() => icons.bell(colors.white, 18)}
						color={colors.primary} />
					<IconButton
						handlePress={() => navigation.navigate(routes.chats)}
						icon={() => icons.message(colors.white, 18)}
						color={colors.primary} style={{ marginLeft: 5 }} />
				</Row>
			</View>
		)
	}

	const dashView = () => {
		const options = [
			{
				icon: icons.plus,
				title: "Add",
				func: () => null,
			},
			{
				icon: icons.addUser,
				title: "Driver",
				func: () => null,
			},
			{
				icon: icons.barGraph,
				title: "Analysis",
				func: () => null,
			},
			{
				icon: icons.more,
				title: "More",
				func: () => null,
			}
		]

		return (
			<View style={{ padding: 15, backgroundColor: colors.lightBG, borderRadius: 10 }}>
				<Regular color={colors.black} style={{ marginBottom: 5 }}>Current Balance</Regular>
				<Row alignItems="flex-end" >
					<Heading color={colors.primary} fontSize={28}>£ 987</Heading>
					<Title color={colors.black + '90'} style={{ marginBottom: 5 }}>.08</Title>
				</Row>

				<View style={{ marginTop: 15 }}>
					<Row alignItems="center" justifyContent="space-between">
						{options.map((el, index) =>
							<TouchableOpacity
								onPress={el.func}
								style={{ alignItems: "center" }} key={index}
							>
								<IconButton icon={() => el.icon(colors.primary, 23)} size={40} />
								<Description fontSize={12} style={{ marginTop: 3 }} fontFamily="s">{el.title}</Description>
							</TouchableOpacity>
						)}
					</Row>
				</View>

			</View >
		)
	}

	const jobDetails = () => {

		const jobs = [
			{
				title: "Current",
				val: 10,
			},
			{
				title: "Pending",
				val: 7
			},
			{
				title: "Vertified",
				val: 29
			}
		]

		return (
			<View style={{ marginTop: 15 }}>
				<Row alignItems="center" justifyContent="space-between">
					<Heading>Jobs Evaluation</Heading>
					<TouchableOpacity>
						<Description fontFamily="m">View more</Description>
					</TouchableOpacity>
				</Row>

				<View style={{ marginTop: 10 }}>
					<Row alignItems="center" justifyContent="space-between">
						{jobs.map((el, index) =>
							<TouchableOpacity key={index} style={{ backgroundColor: colors.lightBG, width: 105, paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5 }}>
								<Regular fontFamily="s" >{el.title}</Regular>
								<View style={{ marginTop: 5 }}>
									<Row justifyContent="flex-end">
										<Heading align="right" fontSize={22}>{el.val}</Heading>
									</Row>
								</View>
							</TouchableOpacity>
						)}
					</Row>

				</View>

			</View>
		)
	}

	return (
		<RootView isInBottomTab >
			{headerView()}
			{/* {dashView()} */}
			{/* {jobDetails()} */}
		</RootView>
	)
}

export default Dashboard
