import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {IconsBtnWithTitle} from '../../../components/Buttons';
import EmptyView from '../../../components/EmptyView';
import MyHeader from '../../../components/MyHeader';
import MyLoader from '../../../components/MyLoader';
import MyRefreshControl from '../../../components/MyRefreshControl';
import RootView from '../../../components/RootView';
import {Description, Regular} from '../../../components/Typography';
import {JOBS_LIST} from '../../../DAL';
import JobView from '../../../MajorComponents/JobView';
import routes from '../../../navigations/routes';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {colors, gaps, icons, optionList} from '../../../utils';
import {__styles} from './__styles';
import {
  DELETE_JOB,
  SEND_JOB_REQUEST,
  UPDATE_PAYMENT_STATUS,
} from '../../../DAL/jobs';
import {
  showErrorToast,
  showInfoToast,
  showSuccessToast,
} from '../../../functions/showToast';
import dayjs from 'dayjs';
import {useSelector} from 'react-redux';
import {selectUser} from '../../../redux/reducers/userSlice';
import OptionModal from '../../../components/OptionModal';
import CreatePdf from '../../../functions/CreatePdf';
import ConfirmationModal from '../../../components/ConfirmationModal';
import downloadFile from '../../../functions/downloadFile';
import CancelModal from '../JobDetail/CancelModal';
import {useFocusEffect} from '@react-navigation/native';
import PaymentConfirmationModal from '../../../components/PaymentConfirmationModal';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import MyChip from '../../../components/MyChip';
import FooterLoader from '../../../components/FooterLoader';

const JobList = ({navigation, route}) => {
  const ref_options = useRef();
  const ref_confirm = useRef();
  const ref_cancel = useRef();
  const ref_paymentConfirmationModal = useRef();
  const {user} = useSelector(selectUser);
  const companySettings = useSelector(selectCompanySettings);
  const [selectedTab, setSelectedTab] = useState(0);
  const tab_ref = useRef(null);
  const [jobsList, setJobsList] = useState([]);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [tabs, setTabs] = useState([
    {title: 'All', type: undefined},
    {title: 'Pending', type: 'pending'},
    {title: 'Waiting Approval', type: 'waiting'},
    {title: 'Assigned', type: 'assigned'},
    {title: 'Live', type: 'live'},
    {title: 'Completed', type: 'completed'},
    {title: 'No Show', type: 'passenger_not_available'},
    {title: 'Cancelled', type: 'cancelled'},
  ]);

  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
  });
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
  });
  const [filterView, setFilterView] = useState(false);

  const callback = (jobId, job) => {
    if (jobId && job?.job_status == tabs[selectedTab]?.type) {
      let index = jobsList.findIndex(x => x?._id == jobId);
      if (index > -1) {
        if (job) {
          jobsList.splice(index, 1, job);
        } else {
          jobsList.splice(index, 1);
        }
      }
      setJobsList([...jobsList]);
    } else {
      pagingRef.current.page = 0;
      pagingRef.current.canLoadMore = false;
      setLoaders({overall: true, pagination: false, refresh: false});
      getJobsList();
    }
  };

  const paymentStatusUpdate = job => {
    ref_paymentConfirmationModal?.current?.show({
      title: 'Manage Payout',
      desc: 'Driver canceled the job as passenger wasn’t present. Do you want to release or cancel the payout?',
      job,
      onAction: action => updatePaymentStatus(action, job),
    });
  };

  const updatePaymentStatus = async (action, job) => {
    try {
      setLoaders({overall: true, pagination: false, refresh: false});

      const res = await UPDATE_PAYMENT_STATUS({
        navigation,
        id: job?._id,
        data: {
          payment_status: action?.action,
          no_show_job_fare: Number(action?.values?.companyFare),
          no_show_driver_fare: Number(action?.values?.driverFare),
        },
      });
      if (res?.code == 200) {
        callback(res?.job?._id, res?.job);
      }
    } finally {
      disableLoader();
    }
  };

  const assignDriverToJob = async (driver, forJobId) => {
    setLoaders({overall: true, pagination: false, refresh: false});
    const res = await SEND_JOB_REQUEST({
      navigation,
      jobId: forJobId,
      driverId:
        driver?.driver_type == 'external' ? driver?._id : driver?.user_id,
    });
    if (res.code == 200) {
      callback(res?.job?._id, res?.job);
      showSuccessToast(res?.message);
      disableLoader();
    } else {
      disableLoader();
    }
  };

  const deleteJob = async nJobId => {
    setLoaders({overall: true, pagination: false, refresh: false});
    const res = await DELETE_JOB({navigation, jobId: nJobId});
    if (res.code == 200) {
      showSuccessToast(res?.message);
      disableLoader();
      callback(nJobId);
    } else {
      disableLoader();
    }
  };

  const callBackFilter = (value, selectedTab, filterView) => {
    setFilters({
      startDate: value.startDate,
      endDate: value.endDate,
    });
    setSelectedTab(selectedTab);
    setFilterView(filterView);
    setLoaders({overall: true, pagination: false, refresh: false});
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setJobsList([]);
    getJobsList(false, value, selectedTab);
  };

  const filterRemove = () => {
    setFilters({
      startDate: '',
      endDate: '',
    });
    setFilterView(false);
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: true, pagination: false, refresh: false});
    setJobsList([]);
    getJobsList(true);
  };

  useEffect(() => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: true, pagination: false, refresh: false});
    setJobsList([]);
    getJobsList();
  }, [selectedTab]);

  const disableLoader = () => {
    setLoaders({overall: false, pagination: false, refresh: false});
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: false, pagination: false, refresh: true});
    getJobsList();
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({overall: false, pagination: true, refresh: false});
      getJobsList();
    }
  };

  const previewThePdf = async job => {
    try {
      setLoaders({overall: true, pagination: false, refresh: false});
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
    disableLoader();
  };

  const downloadThePdf = async job => {
    try {
      setLoaders({overall: true, pagination: false, refresh: false});
      const resp = await CreatePdf(job, false, false, companySettings);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    }

    disableLoader();
  };

  const downloadThePdfConfimration = job => {
    console.log(ref_confirm?.current);
    ref_confirm?.current?.show({
      title: 'Download PDF',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: () => downloadThePdf(job),
    });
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
        if (item?.job_status == 'waiting') {
          showInfoToast(
            'The assigned driver must accept the job before it can be completed.',
            'Job Acceptance Pending',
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
      } else if (value == 'noshow') {
        navigation.navigate(routes.remarks, {
          paramsData: {
            jobId: item._id,
            jobStatus: 'passenger_not_available',
            callback,
          },
        });
      } else if (value == 'managePayout') {
        paymentStatusUpdate(item);
      }
    }, 500);
  };

  const filterTheOptions = job => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => {
      if (x?.onShow?.includes(job?.job_status)) {
        if (x?.value === 'managePayout' && job?.payment_status !== 'pending') {
          return false;
        }
        if (job?.is_manual && x?.forExternalDriver) {
          return true;
        } else if (!job?.is_manual && x?.forInternalDriver) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    });
    return nlist;
  };

  const onOptionPress = (item, index) => {
    ref_options?.current?.openModal(filterTheOptions(item), item);
  };

  const getJobsList = async (hideFilter, date, tab) => {
    let start_date = undefined;
    let end_date = undefined;

    if (date?.startDate || filters?.startDate) {
      start_date = dayjs(
        date?.startDate ? date.startDate : filters.startDate,
      ).format('YYYY-MM-DD');
      end_date = dayjs(date?.endDate ? date.endDate : filters.endDate).format(
        'YYYY-MM-DD',
      );
    }

    if (hideFilter === true) {
      start_date = undefined;
      end_date = undefined;
    }
    console.log('DATE', start_date, end_date, tab);
    const res = await JOBS_LIST({
      navigation,
      page: pagingRef.current.page,
      jobType: tabs[tab ? tab : selectedTab]?.type,
      start_date,
      end_date,
    });
    if (res.code == 200) {
      setJobsList(
        pagingRef.current.page == 0 ? res?.jobs : [...jobsList, ...res.jobs],
      );
      const updatedTabs = tabs.map(tab => {
        const key = tab.type ? tab.type : 'all';
        return {
          ...tab,
          count: res?.job_status_counts?.[key] ?? 0,
        };
      });

      setTabs(updatedTabs);

      let count =
        pagingRef.current.page == 0
          ? res?.jobs.length
          : res?.jobs.length + jobsList.length;
      if (count < res?.count) {
        pagingRef.current.page++;
        pagingRef.current.canLoadMore = true;
      } else {
        pagingRef.current.canLoadMore = false;
      }
      disableLoader();
    } else {
      disableLoader();
    }
  };

  // React.useEffect(() => {
  //   const unsubscribe = navigation.addListener('tabPress', e => {
  //     // Prevent default behavior
  //     // e.preventDefault();
  //     console.log(e, 'tab press');

  //     pagingRef.current.page = 0;
  //     pagingRef.current.canLoadMore = false;
  //     setLoaders({overall: true, pagination: false, refresh: false});
  //     setJobsList([]);
  //     getJobsList();
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  // const filteriew = () => {
  //   return (
  //     <Row
  //       marginTop={15}
  //       marginBottom={10}
  //       paddingHorizontal={15}
  //       alignItems="center">
  //       <Regular>Filtered by:</Regular>
  //       <View
  //         style={{
  //           marginLeft: 10,
  //           backgroundColor: colors.secondary,
  //           borderRadius: 20,
  //           paddingVertical: 5,
  //           paddingHorizontal: 5,
  //           paddingLeft: 10,
  //           flexDirection: 'row',
  //           alignItems: 'center',
  //         }}>
  //         <Regular color={colors.white} fontFamily="B" fontSize={12}>
  //           {`${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
  //             filters.endDate,
  //           ).format('MMM DD, YYYY')}`}
  //         </Regular>
  //         <TouchableOpacity
  //           onPress={() => {
  //             filterRemove();
  //           }}
  //           style={{
  //             marginLeft: 5,
  //             borderRadius: 20,
  //             width: 22,
  //             height: 22,
  //             justifyContent: 'center',
  //             alignItems: 'center',
  //             backgroundColor: colors.white,
  //           }}>
  //           {icons.cross(colors.icon)}
  //         </TouchableOpacity>
  //       </View>
  //     </Row>
  //   );
  // };
  const filtersView = () => {
    if (!filters.startDate) return null;
    return (
      <Row alignItems="center" marginTop={gaps.content} paddingHorizontal={10}>
        <Regular>Filtered by: </Regular>
        <MyChip
          title={`${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
            filters.endDate,
          ).format('MMM DD, YYYY')}`}
          onPress={filterRemove}
        />
      </Row>
    );
  };

  const tabsViews = () => {
    return (
      <FlatList
        data={tabs}
        style={__styles.tabs_container}
        ref={tab_ref}
        KeyExtractor={(_, index) => _?.value}
        horizontal
        contentContainerStyle={{paddingHorizontal: 5}}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => {
          const active = index == selectedTab;
          return (
            <Pressable
              onPress={() => {
                tab_ref?.current?.scrollToIndex({
                  index: index,
                  animated: true,
                  viewPosition: 0.5,
                });
                setSelectedTab(index);
              }}
              style={[
                __styles.tab_wrapper,
                {
                  backgroundColor:
                    index == selectedTab ? colors.primary : undefined,
                },
              ]}>
              <Regular
                fontFamily="b"
                color={index == selectedTab ? colors.white : undefined}>
                {item?.title}
              </Regular>

              <Description color={active ? colors.white : 'gray'}>
                {item?.count || '0'}
              </Description>
            </Pressable>
          );
        }}
      />
    );
  };

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader
        showDrawer
        hideBackButton
        onFilterPress={() => {
          navigation.navigate(routes?.jobFilter, {callBackFilter, selectedTab});
        }}
        rightIconOnPress={() => navigation.navigate(routes.notification)}
        filterView={true}
        notificationView={true}
        title="Jobs"
        redDot={user.unread_count > 0}
      />
      {filtersView()}
      {tabsViews()}
      <Flex flex={1} ph={10}>
        <Flex flex={1}>
          <FlatList
            refreshControl={
              <MyRefreshControl
                refreshing={loaders?.refresh}
                onRefresh={onRefresh}
              />
            }
            ListEmptyComponent={!loaders?.overall ? <EmptyView /> : null}
            onEndReached={onEndReached}
            data={jobsList}
            renderItem={({item, index}) => (
              <JobView
                onOptionPress={onOptionPress}
                item={item}
                index={index}
                type={selectedTab}
                callback={callback}
                onDriverSelect={assignDriverToJob}
                onChosePayment={paymentStatusUpdate}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 10}}
            ListFooterComponent={
              <FooterLoader isVisible={loaders?.pagination} />
            }
          />
        </Flex>

        <MyLoader enable={loaders?.overall} />
        <IconsBtnWithTitle
          handlePress={() =>
            navigation.navigate(routes?.addJob, {callback, type: 'add'})
          }
          icon={() => icons.plus(colors.white)}
          title="Add Job"
        />
      </Flex>

      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />
      <ConfirmationModal ref={ref_confirm} />
      <PaymentConfirmationModal ref={ref_paymentConfirmationModal} />
      <CancelModal callback={callback} ref={ref_cancel} />
    </RootView>
  );
};

export default JobList;
