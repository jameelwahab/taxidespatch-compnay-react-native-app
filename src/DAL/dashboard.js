import invokeApi from '../functions/invokeApi';

export const DASHBOARD = ({navigation,startDate,endDate}) =>
  invokeApi({
    path: `api/init/dashboard?start_date=${startDate}&end_date=${endDate}`,
    navigation: navigation,
    method: 'GET',
    hasToken: true,
  });