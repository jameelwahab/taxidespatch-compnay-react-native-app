import {createNativeStackNavigator} from '@react-navigation/native-stack';
import routes from './routes';
import Login from '../screens/Auth/Login.js';
import EditAddDriver from '../screens/Driver/EditAddDriver';
import {useEffect} from 'react';
import {hideSplash} from 'react-native-splash-view';
import JobAdd from '../screens/Job/JobAdd';
import LocationAdd from '../screens/Job/LocationAdd';
import MyBottomTabs from './MyBottomTabs';
import JobDetail from '../screens/Job/JobDetail';
import DriverDetails from '../screens/Driver/DriverDetails';
import Notification from '../screens/Notifications';
import Chats from '../screens/Chats';
import DriversList from '../screens/Job/DriversList';
import ForgotPass from '../screens/Auth/ForgotPass';
import ResetPass from '../screens/Auth/ResetPass.js';
import OTP from '../screens/Auth/OTP';
import EditProfile from '../screens/Accounts/EditProfile';
import WebViewScreen from '../screens/Accounts/WebView';
import AddAdress from '../screens/Job/AddAdress';
import MapViewScreen from '../screens/Job/MapView';
import Tracking from '../screens/Job/Tracking.js';
import {storage} from '../functions/mmkv.js';
import {setUser} from '../redux/reducers/userSlice.js';
import {useDispatch} from 'react-redux';
import DriverTracking from '../screens/Job/DriverTracking/index.js';
import Subscriptions from '../screens/Accounts/Subscriptions/index.js';
import {INIT_WITHOUT_TOKEN} from '../DAL/init.js';
import {setSettings} from '../redux/reducers/settingSlice.js';
import JobFilter from '../screens/Job/jobFilter/index.js';
import JobHistory from '../screens/Accounts/JobHistory/index.js';
import CompanySetting from '../screens/Accounts/CompanySettings/index.js';
import PreviewPDF from '../screens/Job/JobDetail/Preview.js';
import ExternalDriversAddEdit from '../screens/ExternalDrivers/ExternalDriversAddEdit.js';
import ExternalDriverDetail from '../screens/ExternalDrivers/ExternalDriverDetail.js';
import Remarks from '../screens/Remarks/index.js';
import Payouts from '../screens/Accounts/Payouts/index.js';
import AddPayout from '../screens/Accounts/Payouts/AddPayout.js';
import PayoutDetail from '../screens/Accounts/Payouts/PayoutDetail.js';
import DriverPayouts from '../screens/Driver/DriverPayouts.js';
import DashBoardFilter from '../screens/Dashboard/DashboardFilter.js';
import ChangePassword from '../screens/Accounts/ChangePassword/index.js';
import DriverChangePassword from '../screens/Driver/DriverChangePassword.js';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  const dispatch = useDispatch();

  const init = async () => {
    try {
      let token = storage.getString('token');
      if (token) {
        dispatch(setUser(JSON.parse(storage.getString('user'))));
      }

      let res = await INIT_WITHOUT_TOKEN();
      if (res.code == 200) {
        dispatch(
          setSettings({
            privacyURL: res?.dashboard?.privacy_policy,
            termsURL: res?.dashboard?.terms_and_conditions,
          }),
        );
      }
    } catch (error) {
      console.log('Error in init without token', error);
    }
  };

  useEffect(() => {
    init();
    setTimeout(() => {
      hideSplash();
    }, 300);
  }, []);

  return (
    <Stack.Navigator
      initialRouteName={
        storage.getString('token') ? routes.drawer : routes.login
      }
      // initialRouteName={routes.mapScreen}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={routes.login} component={Login} />

      <Stack.Screen name={routes.forgotPass} component={ForgotPass} />
      <Stack.Screen name={routes.OTP} component={OTP} />
      <Stack.Screen name={routes.resetPass} component={ResetPass} />

      <Stack.Screen name={routes.drawer} component={MyBottomTabs} />
      <Stack.Screen name={routes.driverDetail} component={DriverDetails} />
      <Stack.Screen name={routes.addEditDriver} component={EditAddDriver} />
      <Stack.Screen name={routes.addJob} component={JobAdd} />
      <Stack.Screen name={routes.addLocation} component={LocationAdd} />

      <Stack.Screen name={routes.notification} component={Notification} />
      <Stack.Screen name={routes.chats} component={Chats} />

      <Stack.Screen name={routes.jobDetail} component={JobDetail} />
      <Stack.Screen
        name={routes.selectDriver}
        component={DriversList}
        options={{animation: 'none'}}
      />

      <Stack.Screen name={routes.editProfile} component={EditProfile} />
      <Stack.Screen name={routes.webView} component={WebViewScreen} />
      <Stack.Screen
        name={routes.subscriptionsPlans}
        component={Subscriptions}
      />

      <Stack.Screen name={routes.changePassword} component={ChangePassword} />
      <Stack.Screen name={routes.addAddress} component={AddAdress} />
      <Stack.Screen name={routes.mapScreen} component={MapViewScreen} />
      <Stack.Screen name={routes.tracking} component={Tracking} />
      <Stack.Screen name={routes.driverTracking} component={DriverTracking} />
      <Stack.Screen
        name={routes.externalDriverDetail}
        component={ExternalDriverDetail}
      />
      <Stack.Screen
        name={routes.addExternalDriver}
        component={ExternalDriversAddEdit}
      />
      <Stack.Screen name={routes.jobFilter} component={JobFilter} />
      <Stack.Screen name={routes.jobHistory} component={JobHistory} />
      <Stack.Screen name={routes.companySetting} component={CompanySetting} />
      <Stack.Screen name={routes.prereviewPdf} component={PreviewPDF} />
      <Stack.Screen
        name={routes.driverChangePassword}
        component={DriverChangePassword}
      />
      <Stack.Screen name={routes.remarks} component={Remarks} />
      <Stack.Screen name={routes.payouts} component={Payouts} />
      <Stack.Screen name={routes.addPayOut} component={AddPayout} />
      <Stack.Screen name={routes.payoutSetail} component={PayoutDetail} />
      <Stack.Screen name={routes.driverPayouts} component={DriverPayouts} />
      <Stack.Screen name={routes.dashboardFilter} component={DashBoardFilter} />
    </Stack.Navigator>
  );
};

export default MainStack;
