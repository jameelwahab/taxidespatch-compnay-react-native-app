import MyHeader from '../../../components/MyHeader'
import RootView from '../../../components/RootView'
import { colors, icons, publish_key } from '../../../utils'
import { IconButton, MyButton } from '../../../components/Buttons'
import { useEffect, useState } from 'react';
import { GET_PLANS_LIST, SUBSCRIBE_ONE_TIME_PLAN } from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import { Alert, FlatList, Touchable, TouchableOpacity, View } from "react-native"
import { Description, Heading, Regular, Title } from '../../../components/Typography';
import { StripeProvider, useStripe, CardForm, } from '@stripe/stripe-react-native';
import numFormatter from '../../../functions/numFormatter';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import Modal from "react-native-modal"
import { showErrorToast, showSuccessToast } from '../../../functions/showToast';
import MyRefreshControl from '../../../components/MyRefreshControl';

const Subscriptions = ({ navigation }) => {
	const [list, setList] = useState([])
	const [loading, setLoading] = useState(false)
	const [refreshing, setRefreshing] = useState(false)
	const [showModal, setShowModal] = useState({ isVisible: false, item: null })
	const [cardDetails, setCardDetails] = useState(undefined)

	const { confirmPayment, createToken } = useStripe()

	async function getList() {
		try {
			const res = await GET_PLANS_LIST({ navigation })
			if (!!res && res.code == 200) {
				setList(res.payment_plans.filter(el => el.plan_access == "paid"))
			}
		}
		catch (e) {
			console.log(e, 'err')
		}
		finally {
			setLoading(false)
			setRefreshing(false)
		}
	}

	const handlePayement = async () => {
		if (!cardDetails || !cardDetails?.complete) {
			showErrorToast("Invalied Card Details")
			return
		}


		console.log("here we go", showModal.item.plan_access_type)
		if (showModal.item.plan_access_type == "one-time") {
			clodeModal()
			setLoading(true)
			try {
				const res = await SUBSCRIBE_ONE_TIME_PLAN({ navigation, id: showModal.item._id })

				if (!!res && res.code == 200) {
					console.log(res.payment.payment_intent.client_secret, "here")

					const { error, paymentIntent } = await confirmPayment(res.payment.payment_intent.client_secret, { paymentMethodType: "Card" });
					console.log(paymentIntent, "herer")
					console.log(error)
					if (error) {
						Alert.alert(`Payment failed: ${error.localizedMessage}`);
						showErrorToast("Something went wrong please contact support", "Payment Failed")
					} else if (paymentIntent) {
						showSuccessToast("You have purchased the subscription plan", "Payment Successfull")
						getList()
					}

				}



			}
			catch (e) {
				console.log(e, "here")
			}


		}
		else if (showModal.item.plan_access_type == "recurring") {
			console.log("kochi mo")
			try {
				const genTokken = await createToken({
					type: "Card",
				})
				console.log(genTokken.token.id)
			}
			catch (e) {
				console.log(e, "error")
			}
		}


	};

	useEffect(() => {
		getList()
	}, [])


	const __renderItems = ({ item, index }) => {
		const isFree = item.plan_access != "paid"
		const isRecurr = item.plan_access_type == "recurring";
		function handlePress() {
			if (item.plan_access == "free") {
				showSuccessToast("Subscription added successfuly")
				navigation.goBack()
			}
			else {
				setShowModal({ isVisible: true, item })
			}
		}
		return (
			<TouchableOpacity
				onPress={handlePress}
				style={{ backgroundColor: colors.white, padding: 10, borderRadius: 10, marginTop: 10 }}>
				<Row alignItems="flex-end" justifyContent="space-between">
					<View>
						{!isFree && <Row alignItems="center">
							<Title color={colors.primary}>{"£. " + numFormatter(item.plan_price)}</Title>
							{isRecurr &&
								<>
									<Heading fontSize={22}>/</Heading>
									<Title color={colors.primary}>{item.plan_type}</Title>
								</>
							}
						</Row>}
						<Title numberOfLines={1} fontFamily="b">{item.plan_title}</Title>
					</View>
					<View style={{ padding: 7, borderRadius: 5, backgroundColor: colors.secondary + '22' }}>
						<Regular fontFamily="b" color={colors.secondary}>{item.plan_access.toUpperCase()}</Regular>
					</View>
				</Row>

				{isRecurr &&
					<>
						<Row style={{ paddingBottom: 5, paddingTop: 5 }}>
							<Flex flex={1}>
								<Regular fontFamily="b">Plan Price</Regular>
								<Description>{numFormatter(item.plan_price, undefined, true)}</Description>
							</Flex>

							<Flex flex={1}>
								<Regular fontFamily="b">Total Amount</Regular>
								<Description>{numFormatter(item.total_amount, undefined, true)}</Description>
							</Flex>

						</Row>
						<Row>
							<Flex flex={1}>
								<Regular fontFamily="b">Installment</Regular>
								<Description>{numFormatter(item.installment_amount, undefined, true)}</Description>
							</Flex>

							<Flex flex={1}>
								<Regular fontFamily="b">Initial Amount</Regular>
								<Description>{numFormatter(item.initial_amount, undefined, true)}</Description>
							</Flex>

						</Row>
					</>
				}

				{!isFree &&
					<>
						<Row style={{ paddingTop: 5 }}>
							{isRecurr && <Flex flex={1}>
								<Regular fontFamily="b">Trial Period</Regular>
								<Description>{numFormatter(item.initial_amount) + " Days"}</Description>
							</Flex>}

							<Flex flex={1}>
								<Regular fontFamily="b">Drivers</Regular>
								<Description>{numFormatter(item.resources.number_of_drivers)}</Description>
							</Flex>
							{
								!isRecurr &&
								<Flex flex={1}>
									<Regular fontFamily="b">Access Type</Regular>
									<Description>One Time Purchase</Description>
								</Flex>
							}
						</Row>
					</>
				}

				{
					!isRecurr &&
					<Description numberOfLines={3} style={{ marginTop: 10 }}>{item.plan_description}</Description>
				}


			</TouchableOpacity>
		)
	}


	function clodeModal() { setShowModal({ isVisible: false, item: null }) }

	const paymentModel = () => {
		return (
			<Modal
				isVisible={showModal.isVisible}
				onBackButtonPress={clodeModal}
				onBackdropPress={clodeModal}
				useNativeDriverForBackdrop={true}
				style={{}}>
				<View style={{
					backgroundColor: colors.white,
					padding: 10,
					borderRadius: 10,
				}}>
					<Row alignItems="center" justifyContent="space-between">
						<Title>Enter your card Details</Title>
						<IconButton
							icon={icons.cross} color={colors.primaryLight}
							handlePress={clodeModal}
						/>
					</Row>
					<CardForm
						postalCodeEnabled={true}
						placeholders={{
							number: '4242 4242 4242 4242',
							cvc: 'CVC',
							expiration: 'MM|YY',
						}}
						// autofocus
						cardStyle={{
							textColor: colors.black,
							placeholderColor: colors.border,
							cursorColor: colors.black,
							backgroundColor: colors.white
						}}
						style={{
							height: 250,
							backgroundColor: colors.white
						}}
						onFormComplete={cardDetails => {
							setCardDetails(cardDetails);
							console.log(cardDetails);

						}}
						defaultValues={{
							countryCode: 'US',
						}}
					/>

					<MyButton
						handlePress={handlePayement}
						title={numFormatter(showModal?.item?.plan_price, undefined, true)}
					/>

				</View>
			</Modal>
		)
	}

	function onRefresh() {
		setRefreshing(true)
		getList()
	}

	return (
		<StripeProvider
			publishableKey={publish_key}
		>
			<RootView>
				<MyHeader title="Subscription Plans"
					rightIcon={() => <IconButton icon={() => icons.filter(colors.white)} color={colors.secondary} />}
				/>
				<FlatList
					data={list}
					KeyExtractor={(_, index) => index.toString()}
					refreshControl={
						<MyRefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
						/>
					}
					renderItem={__renderItems}
				/>
				<MyLoader enable={loading} />
				{paymentModel()}
			</RootView>
		</StripeProvider>
	)
}

export default Subscriptions
