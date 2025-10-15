import invokeApi from '../functions/invokeApi';

export const ADD_JOB = ({navigation, body}) =>
  invokeApi({
    path: `api/jobs/add_job`,
    navigation: navigation,
    method: 'POST',
    hasToken: true,
    postData: body,
  });

export const DELETE_JOB = ({navigation, jobId}) =>
  invokeApi({
    path: `api/jobs/delete_job/${jobId}`,
    navigation: navigation,
    method: 'DELETE',
    hasToken: true,
  });

export const UPDATE_JOB = ({navigation, jobId, body}) =>
  invokeApi({
    path: `api/jobs/update_job/${jobId}`,
    navigation: navigation,
    method: 'PUT',
    hasToken: true,
    postData: body,
  });

export const JOBS_LIST = ({
  navigation,
  page,
  jobType,
  searchText,
  start_date,
  end_date,
}) =>
  invokeApi({
    path: `api/jobs/list_job?page=${page}&limit=10`,
    navigation: navigation,
    method: 'POST',
    hasToken: true,
    postData: {
      search: searchText,
      job_status: jobType,
      start_date: start_date,
      end_date: end_date,
    },
  });

export const JOB_DETAIL = ({navigation, jobId}) =>
  invokeApi({
    path: `api/jobs/detail_job/${jobId}`,
    navigation: navigation,
    method: 'GET',
    hasToken: true,
  });

// export const ASSIGN_DRIVER_TO_JOB = ({navigation, jobId, driverId}) =>
//   invokeApi({
//     path: `api/jobs/update_job_driver`,
//     navigation: navigation,
//     method: 'POST',
//     hasToken: true,
//     postData: {driver_id: driverId, job_id: jobId},
//   });

export const SEND_JOB_REQUEST = ({navigation, jobId, driverId}) =>
  invokeApi({
    path: `api/jobs/send_job_request`,
    navigation: navigation,
    method: 'POST',
    hasToken: true,
    postData: {driver_id: driverId, job_id: jobId},
  });

export const GET_JOB_TRACKING_HISTORY = ({navigation, jobId}) =>
  invokeApi({
    path: `api/jobs/get_job_tracking/${jobId}`,
    navigation: navigation,
    method: 'GET',
    hasToken: true,
  });

export const CANCEL_JOB = ({navigation, jobId, reason}) =>
  invokeApi({
    path: `api/jobs/update_job_status`,
    navigation: navigation,
    method: 'POST',
    postData: {job_id: jobId, job_status: 'cancelled', note: reason},
    hasToken: true,
  });

export const UPDATE_JOB_STATUS = ({navigation, data}) =>
  invokeApi({
    path: `api/jobs/update_job_status`,
    method: 'POST',
    postData: data,
    navigation,
  });

export const UPDATE_PAYMENT_STATUS = ({navigation, id, data}) =>
  invokeApi({
    path: `api/jobs/update_job_payment_status/${id}`,
    method: 'PUT',
    navigation,
    postData: data,
  });

export const COMPLETED_OR_NO_SHOW_JOB_LIST = ({navigation, page, data}) =>
  invokeApi({
    path: `api/jobs/fetch_completed_and_no_show_jobs?page=${page}&limit=10`,
    method: 'POST',
    postData: data,
  });
