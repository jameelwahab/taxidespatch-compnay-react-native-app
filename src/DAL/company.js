import invokeApi from '../functions/invokeApi';

export const UPDATE_COMPANY_INFO = ({data}) =>
  invokeApi({
    path: 'api/company/update_company_app',
    method: 'PUT',
    postData: data,
  });

export const COMPANY_DETAILS = ({navigation}) =>
  invokeApi({
    path: 'api/company/detail_company_app',
    navigation,
  });

export const COMPANY_SETTINGS_DETAIL = ({}) =>
  invokeApi({
    path: `api/company_settings/details_company_settings`,
    method: 'GET',
  });

export const UPDATE_COMPANY_SETTINGS = ({navigation, data}) =>
  invokeApi({
    path: `api/company_settings/update_company_settings`,
    method: 'PUT',
    navigation,
    postData: data,
  });
