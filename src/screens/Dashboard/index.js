import {View, Image} from 'react-native';
import RootView from '../../components/RootView';
import {colors, gaps, icons, optionList, socketUrl} from '../../utils';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {Heading, Regular, Title} from '../../components/Typography';
import MyHeader from '../../components/MyHeader';
import {FlatList} from 'react-native-gesture-handler';
import {useState, useCallback, useRef} from 'react';
import routes from '../../navigations/routes';
import JobView from '../../MajorComponents/JobView';
import {DASHBOARD} from '../../DAL';
import MyLoader from '../../components/MyLoader';
import {isObject} from 'formik';
import EmptyView from '../../components/EmptyView';
import MyRefreshControl from '../../components/MyRefreshControl';
import {useFocusEffect} from '@react-navigation/native';
import {setSettings} from '../../redux/reducers/settingSlice';
import {useDispatch, useSelector} from 'react-redux';
import {setUser, selectUser, setSocket} from '../../redux/reducers/userSlice';
import {storage} from '../../functions/mmkv';
import io from 'socket.io-client';
import {DELETE_JOB, SEND_JOB_REQUEST} from '../../DAL/jobs';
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
import TabView from '../../components/TabView';
import {__dashBoardStyle} from './__styles';
import strings from '../../utils/strings';
import {
  dashboardActiveFilterVlaue,
  dashboardTabList,
} from '../../utils/constant';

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
    type: dashboardActiveFilterVlaue,
  });

  const callback = (jobId, job) => {
    getDashboardData();
  };

  const callBackFilter = value => {
    isFilterApplied.current = true;

    if (value?.type?.value == 'customDate') {
      let startDate = dayjs(value?.startDate).format(strings.YYYY_MM_DD);
      let endDate = dayjs(value?.endDate).format(strings.YYYY_MM_DD);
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
          title: strings.PDFPreview,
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
      title: strings.downloadPDF,
      desc: strings.downloadPDFAlertMessage,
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
            strings.assignDriverBeforeMarkingJobasCompleted,
            strings.driverAssignmentRequired,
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
          title: strings.deleteJob,
          desc: strings.deleteJobAlertMessage,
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
    setFilters({
      startDate: '',
      endDate: '',
      type: dashboardActiveFilterVlaue,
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
        <Regular>{strings.filteredBy} </Regular>
        <MyChip
          title={`${dayjs(filters.startDate).format(
            strings.MMM_DD_YYYY,
          )} - ${dayjs(filters.endDate).format(strings.MMM_DD_YYYY)}`}
          onPress={removeFilter}
        />
      </Row>
    );
  };

  const statsView = () => {
    const jobs = [
      {
        title: strings.jobs,
        icon: icons.job,
        valueKey: strings.live_jobs_count,
      },
      {
        title: strings.payments,
        icon: icons.checkfill,
        valueKey: strings.completed_jobs_count,
      },
    ];

    return (
      <Flex>
        <Flex mt={gaps.content}>
          <Row alignItems="center" justifyContent="space-between">
            {jobs.map((el, index) => {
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
                    style={__dashBoardStyle.Linear_gradient_container}>
                    <Image
                      source={
                        index == 0
                          ? require('../../assets/icons/travel.png')
                          : require('../../assets/icons/moneygbp.png')
                      }
                      style={__dashBoardStyle.dashboard_states_icons_style}
                    />

                    <View style={{padding: 10}}>
                      <Title fontSize={16} color={colors.primary}>
                        {el.title}
                      </Title>

                      <Row
                        alignItems="center"
                        marginTop={gaps.fromHeading}
                        justifyContent="space-between">
                        <Heading fontSize={12}>
                          {index == 0 ? strings.totalJobs : strings.jobFares}
                        </Heading>
                        <Regular color={colors.black} fontSize={10}>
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
                        marginTop={gaps.fromHeading}
                        justifyContent="space-between">
                        <Heading fontSize={12}>
                          {index == 0 ? strings.liveJobs : strings.driversFares}
                        </Heading>
                        <Regular color={colors.black} fontSize={10}>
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
                        marginTop={gaps.fromHeading}
                        justifyContent="space-between">
                        <Heading fontSize={12}>
                          {index == 0
                            ? strings.completedJobs
                            : strings.companyRevenue}
                        </Heading>
                        <Regular color={colors.black} fontSize={10}>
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
                        marginTop={gaps.fromHeading}
                        justifyContent="space-between">
                        <Heading fontSize={12}>
                          {index == 0
                            ? strings.waitingJobs
                            : strings.totalPayouts}
                        </Heading>
                        <Regular color={colors.black} fontSize={10}>
                          {index == 0
                            ? data?.waiting_jobs_count
                            : `${
                                companySettings.currency == '$' ? '$' : '£'
                              }${Math.round(
                                data?.company_totals?.total_paid_amount ?? 0,
                              )}`}
                        </Regular>
                      </Row>
                    </View>
                  </LinearGradient>
                </View>
              );
            })}
          </Row>
        </Flex>
      </Flex>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View style={{}}>
        {filtersView()}
        {statsView()}
        <Flex mt={gaps.content}>
          <Heading color={colors.black}>{'Jobs'}</Heading>
        </Flex>
        <TabView
          list={dashboardTabList}
          selected={jobtab}
          setSelected={val => setJobTab(val)}
        />
        <Flex pb={5} />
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
              type={strings.fromDashboard}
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
        title={strings.dashboard}
        hideBackButton
        notificationView={true}
        rightIconOnPress={() => navigation.navigate(routes.notification)}
        redDot={user?.unread_count > 0}
        filterView={true}
        onFilterPress={() =>
          navigation.navigate(routes.dashboardFilter, {
            filters,
            callBackFilter,
            from: strings.fromDashboard,
          })
        }
      />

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
