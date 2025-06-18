import invokeApi from "../functions/invokeApi";

export const DRIVERS_LIST = ({ page, searchText }) => invokeApi({
  path: `api/driver/list_driver?page=${page}&limit=10`,
  method: "POST",
  hasToken: true,
  postData: {
    "search": searchText
  },
})


export const DRIVERS_DETAIL = ({ data }) => invokeApi({
  path: `api/driver/detail_driver_app`,
  method: "POST",
  hasToken: true,
  postData: data,
})

export const DELETE_DRIVER = ({ driverId }) => invokeApi({
  path: `api/driver/delete_driver/${driverId}`,
  method: "DELETE",
  hasToken: true,
})


export const ADD_DRIVER = ({ data }) => invokeApi({
  path: `api/driver/add_driver`,
  method: "POST",
  hasToken: true,
  postData: data,
})

export const UPDATE_DRIVER = ({ data ,driverId}) => invokeApi({
  path: `api/driver/update_driver_app/${driverId}`,
  method: "PUT",
  hasToken: true,
  postData: data,
})


