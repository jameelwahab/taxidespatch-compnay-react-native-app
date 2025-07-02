import invokeApi from "../functions/invokeApi";

export const UPDATE_COMPANY_INFO = ({ data }) => invokeApi({
	path: "api/company/update_company_app",
	method: "PUT",
	postData: data
})

export const COMPANY_DETAILS = ({ navigation }) => invokeApi({
	path: "api/company/detail_company_app",
	navigation,
})
