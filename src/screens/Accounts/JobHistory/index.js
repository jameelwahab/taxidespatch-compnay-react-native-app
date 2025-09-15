// import {StyleSheet, Text, View} from 'react-native';
// import React from 'react';
// import RootView from '../../../components/RootView';
// import {Header} from 'react-native/Libraries/NewAppScreen';
// import MyHeader from '../../../components/MyHeader';

// const JobHistory = () => {
//   return (
//     <RootView>
//       <MyHeader title="Job History" />
//     </RootView>
//   );
// };

// export default JobHistory;

// const styles = StyleSheet.create({});
import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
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
import OptionModal from '../../../components/OptionModal';
import CreatePdf from '../../../functions/CreatePdf';
import downloadFile from '../../../functions/downloadFile';
import ConfirmationModal from '../../../components/ConfirmationModal';

const JobHistory = ({ navigation, route }) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const ref_options = useRef(null);
  const ref_confirm = useRef(null);
  const tab_ref = useRef(null);
  const [jobsList, setJobsList] = useState([]);
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [jobId, setJobId] = useState(null);
  const pagingRef = useRef({ canLoadMore: true, page: 0 });
  const [count, setCount] = useState(0);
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
  // console.log('FILTERS', filters);
  const [buttonLoading, setButtonLoading] = useState(false);

  const callback = (jobId, job) => {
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
      setJobsList([job, ...jobsList]);
    }
  };

  const previewThePdf = async (job) => {
    try {
      setLoaders({ overall: true, pagination: false, refresh: false });
      const resp = await CreatePdf(job, true);
      if (resp?.html) {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: resp.html,
          job: job,
        });
      }
    } catch (error) {
      console.log(error, "error in previewThePdf")
    }
    disableLoader();
  }


  const downloadThePdf = async (job) => {
    try {
      setLoaders({ overall: true, pagination: false, refresh: false });
      const resp = await CreatePdf(job, false);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, "error in downloadThePdf")
    }

    disableLoader();
  }

  const downloadThePdfConfimration = (job) => {
    ref_confirm?.current?.show({
      title: "Download PDF",
      desc: "Are you sure you want to download the PDF?",
      onAgree: () => downloadThePdf(job),
    })
  }

  const handleOptionSelect = (opt, item) => {
    const { value } = opt;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == "preview") {
        previewThePdf(item)
      } else if (value == "download") {
        downloadThePdfConfimration(item)
      }
    }, 500);

  }


  const callBackFilter = (value, selectedTab, filterView) => {
    setFilters({
      startDate: value.startDate,
      endDate: value.endDate,
    });
    console.log('FILTERS', filters);
    setSelectedTab(selectedTab);
    setFilterView(filterView);
    console.log(value, filterView);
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
    setCount(0);
    getJobsList(true);
  };

  useEffect(() => {
    console.log('FROM USEEFFECT');
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({ overall: true, pagination: false, refresh: false });
    setJobsList([]);
    setCount(0);
    getJobsList();
  }, [selectedTab]);

  const filterTheOptions = (job) => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => x?.onShow?.includes(job?.job_status));
    return nlist;
  };

  const onOptionPress = (item, index) => {
    ref_options?.current?.openModal(filterTheOptions(item), item)
  }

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

  const getJobsList = async (hideFilter, date, tab) => {
    console.log('LIST CALL');
    console.log('FILTERED API CALL', filters, selectedTab);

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
      console.log('HIDE VIEW');
      start_date = undefined;
      end_date = undefined;
    }
    console.log('DATE', start_date, end_date, tab);
    const res = await JOBS_LIST({
      navigation,
      page: pagingRef.current.page,
      jobType: 'completed',
      start_date,
      end_date,
    });
    if (res.code == 200) {
      setCount(res?.count);
      setJobsList(
        pagingRef.current.page == 0 ? res?.jobs : [...jobsList, ...res.jobs],
      );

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
            borderRadius: 15,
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

  return (
    <RootView isInBottomTab>
      <MyHeader
        showDrawer
        onFilterPress={() => {
          navigation.navigate(routes?.jobFilter, { callBackFilter, selectedTab });
        }}
        filterView={true}
        title="Jobs History"
      />
      {filterView && filteriew()}

      <Flex flex={1} >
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
                item={item}
                index={index}
                type={selectedTab}
                callback={callback}
                onOptionPress={onOptionPress}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 50, }}
          />
        </Flex>

        <MyLoader enable={loaders?.overall} />
      </Flex>
      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />
      <ConfirmationModal ref={ref_confirm} />
    </RootView>
  );
};

export default JobHistory;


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