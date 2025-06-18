import axios from 'axios';
import { domain } from '../utils/fonts';
import { storage } from './mmkv';

const invokeApi = async ({
	path = "",
	method = "GET",
	showConsole = __DEV__,
	postData,
	hasToken = false,
	headers,
}) => {
	if (hasToken) {
		headers = {
			...headers,
			"x-sh-auth": `${storage.getString("token")}`
		}
	}

	const reqObj = {
		method,
		url: domain + path,
		headers
	}


	let results;

	if (method != 'GET') {
		reqObj.data = postData;
	}
	
	if (showConsole && __DEV__) {
		console.log(`<===REQUEST-OBJECT===>\t %c${path} \n`, 'background:#FF0; color: #000', reqObj,);
	}

	try {
		results = await axios(reqObj);
		if (showConsole && __DEV__) {
			console.log(`<===Api-Success-Result===>\t %c${path} \n`, 'background:#0F0; color: #000', results);
		}
		return results.data;
	}
	catch (error) {
		if (showConsole && __DEV__) {
			console.log(`<===Api-Error===>\t %c${path} \n`, 'background:#F00; color: #FFF', error?.response?.data?.message);
		}

	}
}

export default invokeApi

