import invokeApi from "../functions/invokeApi";

export const UPDATE_COMPANY_INFO = ({ data }) => invokeApi({
	path: "api/company/update_company_app",
	method: "PUT",
	postData: data
})
