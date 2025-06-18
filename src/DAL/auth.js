import invokeApi from "../functions/invokeApi";

export const LOGIN = () => invokeApi({
	api: "/api/app_api/login",
	method: "POST",
})


