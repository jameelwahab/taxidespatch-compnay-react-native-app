import axios from 'axios';
import {API_SECRET_KEY, colors, domain} from '../utils';
import {storage} from './mmkv';
import {showErrorToast} from './showToast';
import routes from '../navigations/routes';

const invokeApi = async ({
  path = '',
  method = 'GET',
  showConsole = __DEV__,
  postData,
  withOutDomain = false,
  headers = {},
  navigation,
  noAlerts = false,
  checkAuth = true,
}) => {
  try {
    let token = storage.getString('token');
    if (token) {
      headers['x-sh-auth'] = token;
    }

    const reqObj = {
      method,
      url: withOutDomain ? path : domain + path,
      headers: {
        ...headers,
        'x-sh-key': API_SECRET_KEY,
        'X-Android-Package': 'com.cabi.company.app',
      },
    };

    let results;

    if (method != 'GET') {
      reqObj.data = postData;
    }

    if (showConsole && __DEV__) {
      console.log(
        `<===REQUEST-OBJECT===>\t %c${path} \n`,
        'background:#FF0; color: #000',
        reqObj,
      );
    }

    results = await axios(reqObj);
    if (showConsole && __DEV__) {
      console.log(
        `<===Api-Success-Result===>\t %c${path} \n`,
        'background:#0F0; color: #000',
        results,
      );
    }
    return results.data;
  } catch (error) {
    if (showConsole && __DEV__) {
      console.log(
        `<===Api-Error===>\t %c${path} \n`,
        'background:#F00; color: #FFF',
        error?.response,
      );
    }
    if (error.code == 'ERR_NETWORK') {
      if (!noAlerts) {
        showErrorToast('No Internet Connection', 'Network Error');
      }
      return {
        code: 'ERR_NETWORK',
        message: 'No Internet Connection',
      };
    } else if (error?.response?.status === 401 && checkAuth == true) {
      if (!noAlerts) {
        // showErrorToast('Please login again', 'Authentication failed');
      }
      try {
        storage.delete('token');
        storage.delete('user');
      } catch (error) {
        console.log(error);
      }
      if (navigation) {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: routes.login,
            },
          ],
        });
      }
    } else {
      if (!noAlerts) {
        if (!!error?.response?.data?.message) {
          showErrorToast(error?.response?.data?.message, 'Error');
        } else {
          showErrorToast(error.message, 'Error');
        }
      }
    }

    return {
      code: error.response.status,
      message: error.response.data.message
        ? error.response.data.message
        : error?.message,
    };
  }
};

export default invokeApi;
