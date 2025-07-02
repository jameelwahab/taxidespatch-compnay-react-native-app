import MyHeader from '../../../components/MyHeader'
import RootView from '../../../components/RootView'
import { colors, icons, publish_key } from '../../../utils'
import { IconButton, MyButton } from '../../../components/Buttons'
import { useEffect, useState } from 'react';
import { GET_PLANS_LIST, SUBSCRIBE_ONE_TIME_PLAN, SUBSCRIBE_PAYMENT_PLAN } from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import { Alert, FlatList, Touchable, TouchableOpacity, View } from "react-native"
import { Description, Heading, Regular, Title } from '../../../components/Typography';
import { StripeProvider, useStripe, CardForm, } from '@stripe/stripe-react-native';
import numFormatter from '../../../functions/numFormatter';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import Modal from "react-native-modal"
import { showErrorToast, showSuccessToast } from '../../../functions/showToast';
import MyRefreshControl from '../../../components/MyRefreshControl';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, setUser } from '../../../redux/reducers/userSlice';
import moveArray from '../../../functions/moveArray';
import EmptyView from '../../../components/EmptyView';

const Subscriptions = ({ navigation }) => {
	const { user } = useSelector(selectUser);
	const dispatch = useDispatch()
	const [list, setList] = useState([])
	const [loading, setLoading] = useState(false)
	const [refreshing, setRefreshing] = useState(false)
	const [showModal, setShowModal] = useState({ isVisible: false, item: null })
	const [cardDetails, setCardDetails] = useState(undefined)

	const [currPlan, setCurrPlan] = useState(0)

	const { confirmPayment, createToken } = useStripe()

	async function getList() {
		try {
			const res = await GET_PLANS_LIST({ navigation })
			if (!!res && res.code == 200) {
				let arr = res.payment_plans.filter(el => el.plan_access == "paid")
				let currPlan = arr.findIndex(el => el?._id === user.current_plan._id)
				console.log(currPlan, "currentPlan")
				// arr = currPlan > 0 ? list : moveArray(arr, currPlan, 0)
				if (currPlan > 0) arr = moveArray(arr, currPlan, 0)
				setCurrPlan(0)
				setList(arr)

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


		if (showModal.item.plan_access_type == "one-time") {
			closeModal()
			setLoading(true)
			try {
				const res = await SUBSCRIBE_ONE_TIME_PLAN({ navigation, id: showModal.item._id })

				if (!!res && res.code == 200) {
					console.log(res.payment.payment_intent.client_secret, "here")

					const { error, paymentIntent } = await confirmPayment(res.payment.payment_intent.client_secret, { paymentMethodType: "Card" });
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
			try {
				setLoading(true)
				closeModal()
				const genTokken = await createToken({
					type: "Card",
				})

				const res = await SUBSCRIBE_PAYMENT_PLAN({
					navigation,
					id: showModal.item._id,
					token: genTokken.token.id,
				})

				if (!!res && res.code == 200) {
					let newUser = {
						...user,
						current_plan: { ...showModal.item }
					}
					dispatch(setUser(newUser));
					setLoading(false)
				}

				else {
					setLoading(false)
				}

			}
			catch (e) {
				console.log(e, "error")
				setLoading(false)
				closeModal()
				showErrorToast("Somethings went wrong, please contact support")
			}

		}


	};

	useEffect(() => {
		setLoading(true)
		getList()
	}, [])

	useEffect(() => console.log(user.current_plan), [user])


	const __renderItems = ({ item, index }) => {

		// console.log(currPlan, 'from here')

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
				disabled={item._id == user.current_plan._id}
				onPress={handlePress}
				style={{ backgroundColor: colors.white, padding: 10, borderRadius: 10, marginTop: 10, }}>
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

					{item._id == user.current_plan._id &&
						<View style={{ padding: 7, borderRadius: 5, backgroundColor: colors.secondary + '22' }}>
							<Regular fontFamily="b" color={colors.secondary}>Current</Regular>
						</View>
					}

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


	function closeModal() { setShowModal({ isVisible: false, item: null }) }

	const paymentModel = () => {
		return (
			<Modal
				isVisible={showModal.isVisible}
				onBackButtonPress={closeModal}
				onBackdropPress={closeModal}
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
							handlePress={closeModal}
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
				/>
				<FlatList
					data={list}
					showsVerticalScrollIndicator={false}
					KeyExtractor={(_, index) => index.toString()}
					ListEmptyComponent={!loading && <EmptyView label="No subscriptions plan found" />}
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
