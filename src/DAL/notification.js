import invokeApi from '../functions/invokeApi';

export const NOTIFICATION_LIS = ({navigation, page}) =>
  invokeApi({
    path: `api/notification/list_user_notification?page=${page}&limit=20`,
    method: 'GET',
    navigation,
  });

export const READ_NOTIFICATION = ({navigation, id}) =>
  invokeApi({
    path: `api/notification/read_notification/${id}`,
    method: 'GET',
    navigation,
  });

export const READ_ALL_NOTIFICATIONS = ({}) =>
  invokeApi({
    path: `api/notification/read_all_notifications`,
    method: 'GET',
  });

export const DELETE_NOTIFICATION = ({id}) =>
  invokeApi({
    path: `api/notification/delete_user_notification/${id}`,
    method: 'DELETE',
  });

export const UPDATE_FCM_TOKEN = ({navigation, data}) =>
  invokeApi({
    path: `api/app_api/update_fcm_token`,
    method: 'PUT',
    navigation,
    postData: data,
  });
