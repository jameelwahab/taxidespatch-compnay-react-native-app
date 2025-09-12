import React, { act, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { IconsBtnWithTitle, MyButton } from '../../../components/Buttons';
import EmptyView from '../../../components/EmptyView';
import MyHeader from '../../../components/MyHeader';
import MyLoader from '../../../components/MyLoader';
import MyRefreshControl from '../../../components/MyRefreshControl';
import RootView from '../../../components/RootView';
import { Description, Regular, Title } from '../../../components/Typography';
import { JOBS_LIST } from '../../../DAL';
import JobView from '../../../MajorComponents/JobView';
import routes from '../../../navigations/routes';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import { colors, icons } from '../../../utils';
import { __styles } from './__styles';
import * as Yup from 'yup';
import Modal from 'react-native-modal';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import MyInputs from '../../../components/MyInputs';
import { useFormik } from 'formik';
import { UPDATE_JOB_STATUS } from '../../../DAL/jobs';
import { showSuccessToast } from '../../../functions/showToast';
import CircleIconView from '../../../components/CircleIconView';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../../redux/reducers/userSlice';
import OptionModal from '../../../components/OptionModal';
import isObject from '../../../functions/isObject';
import CreatePdf from '../../../functions/CreatePdf';
// import { __styles } from './__styles';

const JobList = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const ref_options = useRef();
  const { user } = useSelector(selectUser);
  const [selectedTab, setSelectedTab] = useState(0);
  const tab_ref = useRef(null);
  const [jobsList, setJobsList] = useState([]);
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [jobId, setJobId] = useState(null);
  const pagingRef = useRef({ canLoadMore: true, page: 0 });
  const [jobStatus, setJobStatus] = useState('');
  const [tabs, setTabs] = useState([
    { title: 'All', type: undefined },
    { title: 'Pending', type: 'pending' },
    { title: 'Assigned', type: 'assigned' },
    { title: 'Waiting Approval', type: 'waiting' },
    { title: 'Live', type: 'live' },
    { title: 'Completed', type: 'completed' },
    { title: 'No Show', type: 'passenger_not_available' },
    { title: 'Cancelled', type: 'cancelled' },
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
  const [buttonLoading, setButtonLoading] = useState(false);

  const callback = (jobId, job) => {
    console.log(job,"job from callback")
    if (jobId) {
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
      // setJobsList([job, ...jobsList]);
      pagingRef.current.page = 0;
      pagingRef.current.canLoadMore = false;
      setLoaders({ overall: true, pagination: false, refresh: false });
      setJobsList([]);
      getJobsList();
    }
  };
  const modalOpen = (jobid, jobStatus) => {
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

  const callBackFilter = (value, selectedTab, filterView) => {
    setFilters({
      startDate: value.startDate,
      endDate: value.endDate,
    });
    setSelectedTab(selectedTab);
    setFilterView(filterView);
    setLoaders({ overall: true, pagination: false, refresh: false });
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
    setLoaders({ overall: true, pagination: false, refresh: false });
    setJobsList([]);
    getJobsList(true);
  };

  useEffect(() => {
    console.log('FROM USEEFFECT');
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({ overall: true, pagination: false, refresh: false });
    setJobsList([]);
    getJobsList();
  }, [selectedTab]);

  const disableLoader = () => {
    setLoaders({ overall: false, pagination: false, refresh: false });
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({ overall: false, pagination: false, refresh: true });
    console.log('on refresh triggered');
    getJobsList();
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({ overall: false, pagination: true, refresh: false });
      getJobsList();
    }
  };

  const previewThePdf = async () => {
    const resp = await CreatePdf(item, true);
    console.log(resp, "resp from create pdf")
    if (resp?.html) {
      navigation.navigate(routes.prereviewPdf, {
        title: 'PDF Preview',
        url: resp.html,
      });
    }
  }

  const downloadThePdf = () => {

  }

  const handleOptionSelect = async (opt, item) => {
    const { value } = item;
    ref_options?.current?.closeModal();

    setTimeout(() => {
      if (opt?.value == "preview") {
        previewThePdf()
      } else if (opt == "download") {
        downloadThePdf()
      }
    }, 500);

  }




  const filterTheOptions = (job) => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => x?.onShow?.includes(job?.job_status));
    return nlist;
  };

  const onOptionPress = (item, index) => {
    console.log(item, index, "item,index")
    ref_options?.current?.openModal(filterTheOptions(item), item)
  }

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

  const driverView = driver => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          <Image
            source={{ uri: driver.profile }}
            style={{ width: 30, height: 30, borderRadius: 30 / 2 }}
          />

          <Flex flex={1} ml={10}>
            <View>
              <Regular color={colors.primary}>{driver.name}</Regular>
              <Row alignItems="center">
                <Regular fontFamily="S">{driver.car + ' '}</Regular>
                <Description>({driver.carType})</Description>
              </Row>
            </View>
          </Flex>

          <Row alignItems="center">
            <View
              style={{
                marginRight: 5,
                height: 10,
                width: 10,
                borderRadius: 10 / 2,
                backgroundColor: driver?.stutusColor,
              }}
            />
            <Regular color={colors.text} fontFamily="B">
              {driver?.stutus}
            </Regular>
          </Row>
        </Row>
      </View>
    );
  };

  const filteriew = () => {
    return (
      <Row
        marginTop={15}
        marginBottom={10}
        paddingHorizontal={15}
        alignItems="center">
        <Regular>Filtered by:</Regular>
        <View
          style={{
            marginLeft: 10,
            backgroundColor: colors.secondary,
            borderRadius: 20,
            paddingVertical: 5,
            paddingHorizontal: 5,
            paddingLeft: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Regular color={colors.white} fontFamily="B" fontSize={12}>
            {`${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
              filters.endDate,
            ).format('MMM DD, YYYY')}`}
          </Regular>
          <TouchableOpacity
            onPress={() => {
              filterRemove();
            }}
            style={{
              marginLeft: 5,
              borderRadius: 20,
              width: 22,
              height: 22,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.white,
            }}>
            {icons.cross(colors.icon)}
          </TouchableOpacity>
        </View>
      </Row>
    );
  };
  const tabsViews = () => {
    return (
      <FlatList
        data={tabs}
        style={{
          maxHeight: 50,
          overflow: 'hidden',
          // marginVertical: 10,
          backgroundColor: colors.white,
          marginHorizontal: 10,
          borderRadius: 5,
          paddingVertical: 6,
          borderWidth: 1,
          borderColor: colors.primary + '22',
          marginTop: 10,
        }}
        ref={tab_ref}
        KeyExtractor={(_, index) => _?.value}
        horizontal
        contentContainerStyle={{ paddingHorizontal: 5 }}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const active = index == selectedTab;
          return (
            <Pressable
              onPress={() => {
                tab_ref?.current?.scrollToIndex({
                  index: index,
                  animated: true,
                  viewPosition: 0.5,
                });
                // setJobsList([]);
                setSelectedTab(index);
              }}
              style={{
                height: 35,
                borderRadius: 7,
                paddingHorizontal: 20,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor:
                  index == selectedTab ? colors.primary : undefined,
                paddingVertical: 9,
              }}>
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
          navigation.navigate(routes?.jobFilter, { callBackFilter, selectedTab });
        }}
        rightIconOnPress={() => navigation.navigate(routes.notification)}
        filterView={true}
        notificationView={true}
        title="Jobs"
        redDot={user.unread_count > 0}
      />
      {filterView && filteriew()}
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
            renderItem={({ item, index }) => (
              <JobView
                onOptionPress={onOptionPress}
                item={item}
                index={index}
                type={selectedTab}
                callback={callback}
                modalOpen={modalOpen}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 50 }}
          />
        </Flex>

        <MyLoader enable={loaders?.overall} />
        <IconsBtnWithTitle
          handlePress={() =>
            navigation.navigate(routes?.addJob, { callback, type: 'add' })
          }
          icon={() => icons.plus(colors.white)}
          title="Add Job"
        />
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
              style={[
                style.innerView,
                { paddingBottom: 20, backgroundColor: '#FFFFFF' },
              ]}>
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

      {/* <OptionModal
        ref={ref_options}
        onSelect={handleOptionSelect}
      /> */}
    </RootView>
  );
};


export default JobList;

const style = StyleSheet.create({
  innerView: {
    padding: 10,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
});

const optionList = [
  {
    title: 'Cancel',
    icon: () => icons.cross(colors.icon, 25),
    value: 'cancel',
    onShow: ['live', 'assigned', 'pending',]
  },

  {
    title: 'Pending',
    icon: () => icons.clock_outlined(colors.icon),
    value: 'pending',
    onShow: ['assigned', 'cancelled']
  },
  {
    title: 'Complete',
    icon: () => icons.check(colors.icon),
    value: 'Complete',
    onShow: ['live',]
  },
  {
    title: 'Edit',
    icon: () => icons.edit2(colors.icon),
    value: 'edit',
    onShow: ["waiting", "pending", "waiting", "assigned"]
  },

  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
    onShow: ["waiting", "pending", "assigned"]
  },
  {
    title: 'Preview Pdf',
    icon: () => icons.eyeOpen(colors.icon),
    value: 'preview',
    onShow: ["waiting", "pending", "waiting", "assigned", "live", "completed", "cancelled", "passenger_not_available"]
  },
  {
    title: 'Download Pdf',
    icon: () => icons.download(colors.icon),
    value: 'download',
    onShow: ["waiting", "pending", "waiting", "assigned", "live", "completed", "cancelled", "passenger_not_available"]
  },
];
