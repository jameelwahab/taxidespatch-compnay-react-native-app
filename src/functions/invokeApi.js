import axios from 'axios';
import { domain } from '../utils/fonts';

const invokeApi = async ({
	api = "",
	method = "GET",
	showConsole = __DpostDataEV__,
	postData,
	headers,
}) => {

	const reqObj = {
		method,
		url: domain + api,
		headers: {
			...headers,
			"x-sh-auth": token
		},
	}
	let results;

	if (method === 'POST') {
		reqObj.data = postData;
	}
	if (method === 'PUT') {
		reqObj.data = postData;
	}
	if (method === 'DELETE') {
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
	catch (e) {
		if (showConsole && __DEV__) {
			console.log(`<===Api-Error===>\t %c${path} \n`, 'background:#F00; color: #FFF', error);
		}
	}
}

export default invokeApi

