import invokeApi from '../functions/invokeApi';

export const GET_PLANS_LIST = ({ navigation }) => invokeApi({
	path: "api/payment_plan/list_active_payment_plan",
	navigation
})

export const SUBSCRIBE_ONE_TIME_PLAN = ({ navigation, id }) => invokeApi({
	path: "api/payment/one_time_payment",
	navigation,
	method: "POST",
	postData: {
		payment_plan_id: id
	}
})

export const SUBSCRIBE_PAYMENT_PLAN = ({ navigation, id, token }) => invokeApi({
	path: "api/payment/subscribe_payment_plan",
	navigation,
	method: "POST",
	postData: {
		payment_plan_id: id,
		source_token: token
	}
})
