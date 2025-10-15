import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {IconsBtnWithTitle, MyButton} from '../../../components/Buttons';
import EmptyView from '../../../components/EmptyView';
import MyHeader from '../../../components/MyHeader';
import MyLoader from '../../../components/MyLoader';
import MyRefreshControl from '../../../components/MyRefreshControl';
import RootView from '../../../components/RootView';
import {Description, Regular, Title} from '../../../components/Typography';
import {JOBS_LIST} from '../../../DAL';
import JobView from '../../../MajorComponents/JobView';
import routes from '../../../navigations/routes';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {colors, icons, optionList} from '../../../utils';
import {__styles} from './__styles';
import * as Yup from 'yup';
import Modal from 'react-native-modal';
import {KeyboardStickyView} from 'react-native-keyboard-controller';
import {SafeAreaView} from 'react-native-safe-area-context';
import MyInputs from '../../../components/MyInputs';
import {useFormik} from 'formik';
import {
  COMPLETED_OR_NO_SHOW_JOB_LIST,
  UPDATE_JOB_STATUS,
} from '../../../DAL/jobs';
import {showSuccessToast} from '../../../functions/showToast';
import CircleIconView from '../../../components/CircleIconView';
import dayjs from 'dayjs';
import OptionModal from '../../../components/OptionModal';
import CreatePdf from '../../../functions/CreatePdf';
import downloadFile from '../../../functions/downloadFile';
import ConfirmationModal from '../../../components/ConfirmationModal';
import FooterLoader from '../../../components/FooterLoader';
import MyChip from '../../../components/MyChip';

const JobHistory = ({navigation, route}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const ref_options = useRef(null);
  const ref_confirm = useRef(null);
  const tab_ref = useRef(null);
  const [jobsList, setJobsList] = useState([]);
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [jobId, setJobId] = useState(null);
  const pagingRef = useRef({canLoadMore: true, page: 0});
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

  const previewThePdf = async job => {
    try {
      setLoaders({overall: true, pagination: false, refresh: false});
      const resp = await CreatePdf(job, true);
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
      const resp = await CreatePdf(job, false);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    }

    disableLoader();
  };

  const downloadThePdfConfimration = job => {
    ref_confirm?.current?.show({
      title: 'Download PDF',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: () => downloadThePdf(job),
    });
  };

  const handleOptionSelect = (opt, item) => {
    const {value} = opt;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'preview') {
        previewThePdf(item);
      } else if (value == 'download') {
        downloadThePdfConfimration(item);
      }
    }, 500);
  };

  const callBackFilter = (value, selectedTab, filterView) => {
    setFilters({
      startDate: value.startDate,
      endDate: value.endDate,
    });
    setFilterView(filterView);
    setLoaders({overall: true, pagination: false, refresh: false});
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setJobsList([]);
    getJobsList(false, value);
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
    setCount(0);
    getJobsList();
  };

  useEffect(() => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: true, pagination: false, refresh: false});
    setJobsList([]);
    setCount(0);
    getJobsList();
  }, []);

  const filterTheOptions = job => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => x?.onShow?.includes(job?.job_status));
    return nlist;
  };

  const onOptionPress = (item, index) => {
    ref_options?.current?.openModal(filterTheOptions(item), item);
  };

  const disableLoader = () => {
    setLoaders({overall: false, pagination: false, refresh: false});
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: false, pagination: false, refresh: true});
    console.log('on refresh triggered');
    getJobsList();
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({overall: false, pagination: true, refresh: false});
      getJobsList();
    }
  };

  const getJobsList = async (hideFilter, date, tab) => {
    let start_date = '';
    let end_date = '';
    const data = {};

    if (date?.startDate && date?.endDate) {
      start_date = dayjs(date?.startDate).format('YYYY-MM-DD');
      end_date = dayjs(date?.endDate).format('YYYY-MM-DD');
    }

    if (start_date) {
      data.start_date = start_date;
    }

    if (end_date) {
      data.end_date = end_date;
    }
    console.log('DATE', start_date, end_date, tab);
    const res = await COMPLETED_OR_NO_SHOW_JOB_LIST({
      navigation,
      page: pagingRef.current.page,
      data,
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

  const filtersView = () => {
    if (!filters.startDate) return null;
    return (
      <Row alignItems="center" marginTop={10}>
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
  return (
    <RootView isInBottomTab>
      <MyHeader
        showDrawer
        onFilterPress={() => {
          navigation.navigate(routes?.jobFilter, {callBackFilter});
        }}
        filterView={true}
        title="Jobs History"
      />

      {filtersView()}

      <Flex flex={1}>
        <Flex flex={1}>
          <FlatList
            refreshControl={
              <MyRefreshControl
                refreshing={loaders?.refresh}
                onRefresh={onRefresh}
              />
            }
            ListEmptyComponent={!loaders?.overall ? <EmptyView /> : null}
            ListFooterComponent={
              <FooterLoader isVisible={loaders?.pagination} />
            }
            onEndReached={onEndReached}
            data={jobsList}
            renderItem={({item, index}) => (
              <JobView
                item={item}
                index={index}
                callback={callback}
                onOptionPress={onOptionPress}
                type={'0'}
              />
            )}
            showsVerticalScrollIndicator={false}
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
