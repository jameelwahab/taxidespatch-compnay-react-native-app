import invokeApi from "../functions/invokeApi";

export const UPLOAD_TO_S3 = ({ file }) => invokeApi({
	path: "api/app_api/upload_single_file",
	method: "POST",
	postData: file,
	headers: {
		'Content-Type': 'multipart/form-data',
	}
})
