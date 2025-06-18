import invokeApi from "../functions/invokeApi";

export const UPLOAD_SINGAL_IMAGE = ({ file }) => invokeApi({
  path: `api/app_api/upload_multiple_files`,
  method: "POST",
  hasToken: true,
  postData: file
})


export const UPLOAD_MULTIPLE_IMAGE = ({ file }) => invokeApi({
  path: `api/app_api/upload_single_file`,
  method: "POST",
  hasToken: true,
  postData: file
})