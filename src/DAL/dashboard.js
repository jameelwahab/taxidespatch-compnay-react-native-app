import invokeApi from '../functions/invokeApi';

export const DASHBOARD = ({navigation}) =>
  invokeApi({
    path: `api/init/dashboard`,
    navigation: navigation,
    method: 'GET',
    hasToken: true,
  });