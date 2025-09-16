import invokeApi from '../functions/invokeApi';

export const DRIVERS_LIST = ({navigation, page, searchText, type}) =>
  invokeApi({
    path: `api/driver/list_driver?page=${page}&limit=10`,
    navigation: navigation,
    method: 'POST',
    hasToken: true,
    postData: {
      search: searchText,
      type,
    },
  });

export const DRIVERS_DETAIL = ({navigation, driverId}) =>
  invokeApi({
    path: `api/driver/detail_driver/${driverId}`,
    method: 'GET',
    hasToken: true,
    navigation: navigation,
  });

export const DELETE_DRIVER = ({navigation, driverId}) =>
  invokeApi({
    path: `api/driver/delete_driver/${driverId}`,
    method: 'DELETE',
    hasToken: true,
    navigation: navigation,
  });

export const ADD_DRIVER = ({navigation, data}) =>
  invokeApi({
    path: `api/driver/add_driver`,
    method: 'POST',
    hasToken: true,
    postData: data,
    navigation: navigation,
  });

export const UPDATE_DRIVER = ({navigation, data, driverId}) =>
  invokeApi({
    path: `api/driver/update_driver/${driverId}`,
    method: 'PUT',
    hasToken: true,
    postData: data,
    navigation: navigation,
  });

export const CAR_CATEGORIES = ({navigation}) =>
  invokeApi({
    path: `api/vehicle_category/list_active_vehicle_category`,
    method: 'GET',
    hasToken: true,
    navigation: navigation,
  });

export const CHECK_DRIVER_EXIST = ({navigation, data}) =>
  invokeApi({
    path: `api/app_api/check_email`,
    method: 'POST',
    hasToken: true,
    navigation: navigation,
    postData: data,
  });

export const FETCH_ACTIVE_DRIVERS_FOR_JOB = ({navigation, type, search}) =>
  invokeApi({
    path: `api/driver/fetch_active_drivers?driver_type=${type}&search=${search}`,
    method: 'GET',
    navigation: navigation,
  });

export const CHANGE_DRIVER_PASSWORD = ({navigation, data}) =>
  invokeApi({
    path: `api/app_api/change_user_password`,
    method: 'POST',
    postData: data,
  });
