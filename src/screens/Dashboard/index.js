import {
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Button,
} from 'react-native';
import RootView from '../../components/RootView';
import { colors, icons, socketUrl } from '../../utils';
import { Flex, Row } from '../../UIComponents/FlexViews';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import MyHeader from '../../components/MyHeader';
import { FlatList } from 'react-native-gesture-handler';
import { useState, useCallback, useEffect } from 'react';
import routes from '../../navigations/routes';
import Divider from '../../UIComponents/Divider';
import JobView from '../../MajorComponents/JobView';
import { COMPANY_DETAILS, DASHBOARD } from '../../DAL';
import MyLoader from '../../components/MyLoader';
import { isObject, useFormik } from 'formik';
import EmptyView from '../../components/EmptyView';
import MyRefreshControl from '../../components/MyRefreshControl';
import { useFocusEffect } from '@react-navigation/native';
import CircleIconView from '../../components/CircleIconView';
import { setSettings } from '../../redux/reducers/settingSlice';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, selectUser, setSocket } from '../../redux/reducers/userSlice';
import { storage } from '../../functions/mmkv';
import io from 'socket.io-client';
import Modal from 'react-native-modal';
import * as Yup from 'yup';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import MyInputs from '../../components/MyInputs';
import { MyButton } from '../../components/Buttons';
import { UPDATE_JOB_STATUS } from '../../DAL/jobs';
import { showSuccessToast } from '../../functions/showToast';
import PushNotification, { Importance } from 'react-native-push-notification';
import LinearGradient from 'react-native-linear-gradient';

const Dashboard = ({ navigation }) => {
  const { socket, user } = useSelector(selectUser);
  const [jobtab, setJobTab] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [jobId, setJobId] = useState(null);
  const [jobStatus, setJobStatus] = useState('');
  const [buttonLoading, setButtonLoading] = useState(false);

  const getDashboardData = async () => {
    let res = await DASHBOARD({ navigation });
    if (res.code == 200) {
      setData(res?.dashboard);
      storage.set('user', JSON.stringify(res?.dashboard?.company));
      dispatch(setUser(res?.dashboard?.company));
      dispatch(
        setSettings({
          privacyURL: res?.dashboard?.privacy_policy,
          termsURL: res?.dashboard?.privacy_policy,
        }),
      );
      try {
        if (!socket) {
          console.log(socket, !socket, 'before creatation');
          let socketObj = io(
            socketUrl + '?user_id=' + res?.dashboard?.company?.user_id,
          );
          dispatch(setSocket(socketObj));
        }
      } catch (e) {
        console.log(e, 'e');
      }

      setLoading(false);
      setRefreshing(false);
    }
  };

  // modal handeling
  const modalOpen = (jobid, jobStatus) => {
    console.log('JOB ID', jobid);
    console.log('JOB STATUS', jobStatus);

    setJobId(jobid);
    setJobStatus(jobStatus);
    setTimeout(() => {
      setFeedbackModalVisible(true);
    }, 500);
  };

  const closeModal = () => {
    resetForm?.();
    setFeedbackModalVisible(false);
  };
  const { values, errors, touched, handleChange, handleSubmit, resetForm } =
    useFormik({
      initialValues: { note: '' },
      validationSchema: Yup.object().shape({
        note: Yup.string().required('Feedback is required'),
      }),
      onSubmit: async val => {
        const data = {
          job_id: jobId,
          note: val.note,
          job_status: jobStatus,
        };
        console.log('DATA', data);
        setButtonLoading(true);

        const res = await UPDATE_JOB_STATUS({ navigation, data });
        if (res?.code == 200) {
          onRefresh();
          closeModal();
          showSuccessToast(`Job status updated successfully`);
        }
        setButtonLoading(false);
      },
    });

  const onRefresh = async () => {
    setRefreshing(true);
    getDashboardData();
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getDashboardData();
    }, [socket]),
  );

  const notification = () => {
    PushNotification.localNotification({
      channelId: 'channel-id',
      title: 'New Message',
      message: 'You have a new notification!',
      playSound: true,
      soundName: 'default',
      importance: Importance.HIGH,
    });
  };

  const statsView = () => {
    const jobs = [
      {
        title: 'Jobs',
        icon: icons.job,
        valueKey: 'live_jobs_count',
      },
      {
        title: 'Payments',
        icon: icons.checkfill,
        valueKey: 'completed_jobs_count',
      },
    ];

    return (
      <View style={{ paddingBottom: 10 }}>
        <View style={{ marginTop: 10 }}>
          <Row alignItems="center" justifyContent="space-between">
            {jobs.map(
              (el, index) => {
                return (
                  <View
                    style={{
                      marginRight: index != 0 ? 5 : 0,
                      marginLeft: index != 0 ? 5 : 0,
                      flex: 1,
                    }}
                  >
                    <LinearGradient
                      colors={
                        index === 0
                          ? ['#c0e3ff', '#e2f1fd']
                          : ['#c8e6c9', '#ecf6e5']
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      key={index}
                      style={{
                        flex: 1,
                        borderRadius: 10,
                      }}>
                      {/* <Image
                      source={
                        index == 0
                          ? require('../../assets/icons/travel.png')
                          : require('../../assets/images/car.png')
                      }
                      style={[
                        // StyleSheet.absoluteFillObject,
                        {
                          width: 40,
                          height: 40,
                          position: 'absolute',
                          resizeMode: 'contain',
                          opacity: 0.1,
                          right: 10,
                          top: 50,
                        },
                      ]}
                    /> */}

                      <View style={{ padding: 10, }}>
                        <Title fontSize={16} color={colors.primary}>
                          {el.title}
                        </Title>
                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={9}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 ? 'Total Jobs' : 'Job Fares '}
                          </Heading>
                          {/* {icons.pound(colors.black, 25)} */}
                          <Regular
                            style={{ marginLeft: 10 }}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data.total_jobs_count
                              : `£ ${Math.round(
                                data?.company_totals?.total_job_fare,
                              )} `}
                          </Regular>
                        </Row>

                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={5}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 ? 'Live Jobs' : 'Drivers Payout '}
                          </Heading>
                          {/* {icons.pound(colors.black, 25)} */}
                          <Regular
                            style={{ marginLeft: 10 }}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data.live_jobs_count
                              : `£ ${Math.round(
                                data?.company_totals?.total_driver_fare,
                              )}`}
                          </Regular>
                        </Row>

                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={5}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 ? 'Completed Jobs' : 'Company Revenue'}
                          </Heading>
                          {/* {icons.pound(colors.black, 25)} */}
                          <Regular
                            style={{ marginLeft: 10 }}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data.completed_jobs_count
                              : `£ ${Math.round(data?.company_totals?.revenue)}`}
                          </Regular>
                        </Row>

                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={5}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 && 'Waiting Jobs'}
                          </Heading>
                          {/* {icons.pound(colors.black, 25)} */}
                          <Regular
                            style={{ marginLeft: 10 }}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0 && data.completed_jobs_count}
                          </Regular>
                        </Row>

                        {/* 
                <View
                  style={{
                    backgroundColor: colors.white,
                    alignItems: 'flex-end',
                    marginTop: 5,
                  }}>
                  <Description color={colors.secondary}>
                    Since last month
                  </Description>
                </View> */}
                      </View>
                    </LinearGradient>
                  </View>
                );
              },

              // <View
              //   key={index}
              //   style={[
              //     {
              //       backgroundColor:
              //         index == 0
              //           ? '#A3D3CD'
              //           : index == 1
              //           ? '#DCEFAF'
              //           : '#E4B4B5',
              //       flex: 1,
              //       paddingVertical: 10,
              //       paddingHorizontal: 10,
              //       borderRadius: 10,
              //       marginLeft: index != 0 ? 10 : 0,
              //     },
              //     __styles.some_shadow,
              //   ]}>
              //   <Row
              //     justifyContent="flex-end"
              //     alignItems="flex-end"
              //     style={{flex: 1}}>
              //     {el.icon(
              //       index == 2
              //         ? '#b8474f'
              //         : index == 1
              //         ? '#b6db57'
              //         : index == 0
              //         ? '#65b3ab'
              //         : undefined,
              //     )}
              //   </Row>
              //   <View style={{marginTop: 0}}>
              //     {console.log(el, 'cjecl')}
              //     {console.log(data, 'data')}
              //     <Heading align="right" fontSize={35} color={colors.black}>
              //       {index == 2 ? '£' : ''}
              //       {data[el?.valueKey]}
              //     </Heading>
              //     <Regular fontFamily="b" fontSize={11}>
              //       {el.title}
              //     </Regular>
              //   </View>
              // </View>
            )}
          </Row>
        </View>
      </View>
    );
  };

  const tabView = (list, selected, setSelected) => {
    if (list.length == 0) return null;
    return (
      <View
        style={{
          backgroundColor: colors.white,
          padding: 2,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: colors.primary + '22',
        }}>
        <Row alignItems="center" justifyContent="center">
          {list.map((el, index) => (
            <TouchableOpacity
              onPress={() => setSelected(index)}
              key={index}
              style={{
                flex: 1,
                alignItems: 'center',
                backgroundColor: index == selected ? colors.primary : undefined,
                paddingVertical: 7,
                borderRadius: 10,
              }}>
              <Regular
                fontSize={14}
                fontFamily="b"
                color={index == selected ? colors.white : undefined}>
                {el}
              </Regular>
            </TouchableOpacity>
          ))}
        </Row>
      </View>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View style={{}}>
        {statsView()}
        <Heading color={colors.black} style={{ marginBottom: 5 }}>
          {'Jobs'}
        </Heading>
        {tabView(['Live Jobs', 'Pending'], jobtab, val => setJobTab(val))}
        <View style={{ marginBottom: 5 }} />
      </View>
    );
  };

  const jobsListing = () => {
    return (
      <View style={{ flex: 1 }}>
        <FlatList
          refreshControl={
            <MyRefreshControl onRefresh={onRefresh} refreshing={refreshing} />
          }
          contentContainerStyle={{ paddingBottom: 10 }}
          ListHeaderComponent={listHeaderComponent()}
          showsVerticalScrollIndicator={false}
          data={data ? (jobtab == 0 ? data.live_jobs : data.pending_jobs) : []}
          KeyExtractor={item => item._id}
          ListEmptyComponent={!loading && <EmptyView />}
          renderItem={({ item, index }) => (
            <JobView
              item={item}
              index={index}
              type="dashboard"
              modalOpen={modalOpen}
            />
          )}
        />
      </View>
    );
  };

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader
        title="Dashboard"
        hideBackButton
        notificationView={true}
        rightIconOnPress={() => navigation.navigate(routes.notification)}
        redDot={user?.unread_count > 0}
      />
      {/* <Button title="Notification" onPress={notification} /> */}

      <Flex flex={1} ph={10}>
        {isObject(data) ? jobsListing() : !loading && <EmptyView />}
        <MyLoader enable={loading} />
      </Flex>

      <Modal
        onBackdropPress={closeModal}
        isVisible={feedbackModalVisible}
        useNativeDriverForBackdrop={true}
        hideModalContentWhileAnimating={true}
        statusBarTranslucent={true}
        style={{ margin: 0, justifyContent: 'flex-end' }}
        backdropTransitionOutTiming={0}
        animationInTiming={300}
        animationOutTiming={300}>
        <KeyboardStickyView>
          <View>
            <SafeAreaView
              style={{
                paddingBottom: 20,
                backgroundColor: '#FFFFFF',
                padding: 10,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
              }}>
              <View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Row alignItems="center" justifyContent="space-between">
                    <Flex flex={1}>
                      <Title fontSize={18}>Feedback</Title>
                    </Flex>
                    <TouchableOpacity
                      onPress={closeModal}
                      // disabled={loader}
                      style={{
                        padding: 5,
                        backgroundColor: colors.divider,
                        borderRadius: 50,
                      }}>
                      {icons.cross(colors.icon, 17)}
                    </TouchableOpacity>
                  </Row>
                </View>

                <MyInputs
                  label="Notes*"
                  lableSporter={`Write notes for ${jobStatus} the job.`}
                  name="note"
                  placeholder="Enter notes"
                  multiline={true}
                  value={values.note}
                  handleChange={handleChange('note')}
                  errorMessage={errors.note}
                  showError={touched?.note && errors?.note}
                />

                <MyButton
                  title="Submit"
                  handlePress={handleSubmit}
                  loading={buttonLoading}
                />
              </View>
            </SafeAreaView>
          </View>
        </KeyboardStickyView>
      </Modal>
    </RootView>
  );
};

export default Dashboard;
