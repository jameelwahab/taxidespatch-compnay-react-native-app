import invokeApi from '../functions/invokeApi';

export const ADD_EXTERNAL_DRIVER = ({navigation, jobId, data}) =>
  invokeApi({
    path: `api/jobs/assign_manual_driver/${jobId}`,
    method: 'PUT',
    postData: data,
    navigation: navigation,
  });
