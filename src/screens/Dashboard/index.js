import {
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Button,
} from 'react-native';
import RootView from '../../components/RootView';
import {colors, icons, optionList, socketUrl} from '../../utils';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import MyHeader from '../../components/MyHeader';
import {FlatList} from 'react-native-gesture-handler';
import {useState, useCallback, useEffect, useRef} from 'react';
import routes from '../../navigations/routes';
import Divider from '../../UIComponents/Divider';
import JobView from '../../MajorComponents/JobView';
import {COMPANY_DETAILS, DASHBOARD} from '../../DAL';
import MyLoader from '../../components/MyLoader';
import {isObject, useFormik} from 'formik';
import EmptyView from '../../components/EmptyView';
import MyRefreshControl from '../../components/MyRefreshControl';
import {useFocusEffect} from '@react-navigation/native';
import CircleIconView from '../../components/CircleIconView';
import {setSettings} from '../../redux/reducers/settingSlice';
import {useDispatch, useSelector} from 'react-redux';
import {setUser, selectUser, setSocket} from '../../redux/reducers/userSlice';
import {storage} from '../../functions/mmkv';
import io from 'socket.io-client';
import Modal from 'react-native-modal';
import * as Yup from 'yup';
import {KeyboardStickyView} from 'react-native-keyboard-controller';
import {SafeAreaView} from 'react-native-safe-area-context';
import MyInputs from '../../components/MyInputs';
import {MyButton} from '../../components/Buttons';
import {DELETE_JOB, SEND_JOB_REQUEST, UPDATE_JOB_STATUS} from '../../DAL/jobs';
import {showInfoToast, showSuccessToast} from '../../functions/showToast';
import LinearGradient from 'react-native-linear-gradient';
import OptionModal from '../../components/OptionModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import CancelModal from '../Job/JobDetail/CancelModal';
import CreatePdf from '../../functions/CreatePdf';
import downloadFile from '../../functions/downloadFile';
import dayjs from 'dayjs';
import notifee from '@notifee/react-native';
import MyChip from '../../components/MyChip';
import {
  selectCompanySettings,
  setCompanySettings,
} from '../../redux/reducers/companySettingsSlice';
import {getDateRange} from '../../functions/dateRange';

const Dashboard = ({navigation, route}) => {
  const ref_options = useRef();
  const ref_confirm = useRef();
  const ref_cancel = useRef();
  const {socket, user} = useSelector(selectUser);
  const companySettings = useSelector(selectCompanySettings);
  const [jobtab, setJobTab] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const isFilterApplied = useRef(false);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    type: {
      title: 'Last 7 Days',
      value: 'last7days',
    },
  });

  const callback = (jobId, job) => {
    getDashboardData();
  };

  const callBackFilter = value => {
    isFilterApplied.current = true;

    if (value?.type?.value == 'customDate') {
      let startDate = dayjs(value?.startDate).format('YYYY-MM-DD');
      let endDate = dayjs(value?.endDate).format('YYYY-MM-DD');
      setFilters({
        startDate: startDate,
        endDate: endDate,
        type: value?.type,
      });
      setLoading(true);
      getDashboardData(startDate, endDate);
    } else {
      const {startDate, endDate} = getDateRange(value?.type?.value);
      setFilters({
        startDate: startDate,
        endDate: endDate,
        type: value?.type,
      });
      setLoading(true);
      getDashboardData(startDate, endDate);
    }
  };

  const getDashboardData = async (startDate, endDate) => {
    console.log(startDate, endDate);
    try {
      let res = await DASHBOARD({
        navigation,
        startDate: startDate || '',
        endDate: endDate || '',
      });
      if (res.code == 200) {
        const settings = res?.dashboard?.company_settings?.company_settings;
        !!settings && dispatch(setCompanySettings(settings));
        notifee.setBadgeCount(res?.company?.unread_count || 0);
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
      } else {
        setLoading(false);
        setRefreshing(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async nJobId => {
    setLoading(true);
    const res = await DELETE_JOB({navigation, jobId: nJobId});
    if (res.code == 200) {
      getDashboardData();
      showSuccessToast(res?.message);
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const previewThePdf = async job => {
    try {
      setLoading(true);
      const resp = await CreatePdf(job, true, false, companySettings);
      if (resp?.html) {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: resp.html,
          job: job,
        });
      }
    } catch (error) {
      console.log(error, 'error in previewThePdf');
    }
    setLoading(false);
  };

  const downloadThePdf = async job => {
    try {
      setLoading(true);
      const resp = await CreatePdf(job, false, false, companySettings);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    }
    setLoading(false);
  };

  const downloadThePdfConfimration = job => {
    console.log(ref_confirm?.current);
    ref_confirm?.current?.show({
      title: 'Download PDF',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: () => downloadThePdf(job),
    });
  };

  const assignDriverToJob = async (driver, forJobId) => {
    setLoading(true);
    const res = await SEND_JOB_REQUEST({
      navigation,
      jobId: forJobId,
      driverId:
        driver?.driver_type == 'external' ? driver?._id : driver?.user_id,
    });
    if (res.code == 200) {
      getDashboardData();
      showSuccessToast(res?.message);
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const handleOptionSelect = async (opt, item) => {
    const {value} = opt;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'preview') {
        previewThePdf(item);
      } else if (value == 'download') {
        downloadThePdfConfimration(item);
      } else if (value == 'pending') {
        ref_cancel?.current?.openModal(item._id, 'pending');
      } else if (value == 'complete') {
        if (item?.job_status == 'pending') {
          showInfoToast(
            'Please assign a driver before marking this job as completed.',
            'Driver Assignment Required',
          );
          return;
        }
        ref_cancel?.current?.openModal(item._id, 'completed');
      } else if (value == 'cancel') {
        ref_cancel?.current?.openModal(item._id, 'cancelled');
      } else if (value == 'edit') {
        navigation.navigate(routes?.addJob, {
          job: item,
          callback: callback,
        });
      } else if (value == 'delete') {
        ref_confirm?.current?.show({
          title: 'Delete Job',
          desc: 'Are you sure you want to delete this job?',
          onAgree: () => deleteJob(item._id),
        });
      }
      //  else if (value == 'noshow') {
      //   navigation.navigate(routes.remarks, {
      //     paramsData: {jobId: item._id, jobStatus: 'passenger_not_available'},
      //   });
      // }
    }, 500);
  };

  const filterTheOptions = job => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => x?.onShow?.includes(job?.job_status));
    return nlist;
  };

  const onOptionPress = (item, index) => {
    ref_options?.current?.openModal(filterTheOptions(item), item);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    getDashboardData();
  };
  const removeFilter = () => {
    console.log('remove');
    setFilters({
      startDate: '',
      endDate: '',
      type: {
        title: 'Last 7 Days',
        value: 'last7days',
      },
    });
    setLoading(true);
    getDashboardData('', '');
    isFilterApplied.current = false;
  };

  useFocusEffect(
    useCallback(() => {
      if (isFilterApplied.current) return;
      setLoading(true);
      getDashboardData('', '');
    }, [socket]),
  );

  const filtersView = () => {
    if (!filters.startDate) return null;
    return (
      <Row alignItems="center" marginTop={10}>
        <Regular>Filtered by: </Regular>
        <MyChip
          title={`${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
            filters.endDate,
          ).format('MMM DD, YYYY')}`}
          onPress={removeFilter}
        />
      </Row>
    );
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
      <View style={{paddingBottom: 10}}>
        <View style={{marginTop: 10}}>
          <Row alignItems="center" justifyContent="space-between">
            {jobs.map(
              (el, index) => {
                return (
                  <View
                    key={index}
                    style={{
                      marginRight: index != 0 ? 5 : 0,
                      marginLeft: index != 0 ? 5 : 0,
                      flex: 1,
                    }}>
                    <LinearGradient
                      colors={
                        index === 0
                          ? ['#c0e3ff', '#e2f1fd']
                          : ['#c8e6c9', '#ecf6e5']
                      }
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 1}}
                      key={index}
                      style={{
                        flex: 1,
                        borderRadius: 10,
                      }}>
                      <Image
                        source={
                          index == 0
                            ? require('../../assets/icons/travel.png')
                            : require('../../assets/icons/moneygbp.png')
                        }
                        style={[
                          {
                            width: 25,
                            height: 25,
                            position: 'absolute',
                            resizeMode: 'contain',
                            opacity: 0.1,
                            right: 10,
                            top: 10,
                          },
                        ]}
                      />

                      <View style={{padding: 10}}>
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
                          <Regular
                            style={{marginLeft: 10}}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data?.total_jobs_count
                              : `${
                                  companySettings.currency == '$' ? '$' : '£'
                                }${Math.round(
                                  data?.company_totals?.total_job_fare ?? 0,
                                )}`}
                          </Regular>
                        </Row>

                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={5}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 ? 'Live Jobs' : 'Drivers Fares '}
                          </Heading>
                          <Regular
                            style={{marginLeft: 10}}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data?.live_jobs_count
                              : `${
                                  companySettings.currency == '$' ? '$' : '£'
                                }${Math.round(
                                  data?.company_totals?.total_driver_fare ?? 0,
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
                          <Regular
                            style={{marginLeft: 10}}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data?.completed_jobs_count
                              : `${
                                  companySettings.currency == '$' ? '$' : '£'
                                }${Math.round(
                                  data?.company_totals?.revenue ?? 0,
                                )}`}
                          </Regular>
                        </Row>

                        <Row
                          alignItems="center"
                          style={{}}
                          marginTop={5}
                          justifyContent="space-between">
                          <Heading fontSize={12}>
                            {index == 0 ? 'Waiting Jobs' : 'Total Payouts'}
                          </Heading>
                          <Regular
                            style={{marginLeft: 10}}
                            color={colors.black}
                            fontSize={10}>
                            {index == 0
                              ? data?.waiting_jobs_count
                              : `${
                                  companySettings.currency == '$' ? '$' : '£'
                                }${Math.round(
                                  data?.company_totals?.total_paid_amount ?? 0,
                                )}`}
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
        {filtersView()}
        {statsView()}
        <Heading color={colors.black} style={{marginBottom: 5}}>
          {'Jobs'}
        </Heading>
        {tabView(['Live Jobs', 'Pending'], jobtab, val => setJobTab(val))}
        <View style={{marginBottom: 5}} />
      </View>
    );
  };

  const jobsListing = () => {
    return (
      <View style={{flex: 1}}>
        <FlatList
          refreshControl={
            <MyRefreshControl onRefresh={onRefresh} refreshing={refreshing} />
          }
          contentContainerStyle={{paddingBottom: 10}}
          ListHeaderComponent={listHeaderComponent()}
          showsVerticalScrollIndicator={false}
          data={data ? (jobtab == 0 ? data.live_jobs : data.pending_jobs) : []}
          KeyExtractor={item => item._id}
          ListEmptyComponent={!loading && <EmptyView />}
          renderItem={({item, index}) => (
            <JobView
              item={item}
              index={index}
              type="dashboard"
              onOptionPress={onOptionPress}
              onDriverSelect={assignDriverToJob}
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
        filterView={true}
        onFilterPress={() =>
          navigation.navigate(routes.dashboardFilter, {
            filters,
            callBackFilter,
            from: 'dashboard',
          })
        }
      />
      {/* <Button title="Notification" onPress={notification} /> */}

      <Flex flex={1} ph={10}>
        {isObject(data) ? jobsListing() : !loading && <EmptyView />}
        <MyLoader enable={loading} />
      </Flex>

      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />

      <ConfirmationModal ref={ref_confirm} />
      <CancelModal callback={callback} ref={ref_cancel} />
    </RootView>
  );
};

export default Dashboard;
