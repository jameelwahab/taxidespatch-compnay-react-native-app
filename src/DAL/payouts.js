import invokeApi from '../functions/invokeApi';

export const ADD_PAYOUT = ({navigation, data}) =>
  invokeApi({
    path: `api/payout/add_payout`,
    method: 'POST',
    navigation,
    postData: data,
  });

export const PAYOUT_LIST = ({navigation, page, data}) =>
  invokeApi({
    path: `api/payout/list_payout?page=${page}&limit=10`,
    method: 'POST',
    navigation,
    postData: data,
  });

export const PAYOUT_DETAIL = ({navigation, id}) =>
  invokeApi({
    path: `api/payout/detail_payout/${id}`,
    navigation,
    method: 'GET',
  });

export const DELETE_PAYOUT = ({navigation, id}) =>
  invokeApi({
    path: `api/payout/delete_payout/${id}`,
    method: 'DELETE',
    navigation,
  });

export const DRIVER_PAYOUTS = ({navigation, id, page}) =>
  invokeApi({
    path: `api/payout/list_driver_payout/${id}?page=${page}&limit=15`,
    method: 'GET',
  });
