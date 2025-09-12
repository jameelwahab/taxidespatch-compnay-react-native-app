import invokeApi from '../functions/invokeApi';

// export const ADD_EXTERNAL_DRIVER = ({navigation, jobId, data}) =>
//   invokeApi({
//     path: `api/jobs/assign_manual_driver/${jobId}`,
//     method: 'PUT',
//     postData: data,
//     navigation: navigation,
//   });

export const ADD_EXTERNAL_DRIVER = ({ navigation, jobId, data }) =>
  invokeApi({
    path: `api/driver/add_external_driver`,
    method: 'POST',
    postData: data,
    navigation: navigation,
  });

export const UPDATE_EXTERNAL_DRIVER = ({ navigation, driverId, data }) =>
  invokeApi({
    path: `api/driver/update_external_driver/${driverId}`,
    method: 'PUT',
    postData: data,
    navigation: navigation,
  });
