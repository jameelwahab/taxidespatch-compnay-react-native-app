import {View, Text, FlatList, Pressable, Image} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {IconsBtnWithTitle} from '../../../components/Buttons';
import routes from '../../../navigations/routes';
import {colors, icons} from '../../../utils';
import {__styles} from './__styles';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import Divider from '../../../UIComponents/Divider';
import JobView from '../../../MajorComponents/JobView';
import {JOBS_LIST} from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import MyRefreshControl from '../../../components/MyRefreshControl';
import EmptyView from '../../../components/EmptyView';

const JobList = ({navigation, route}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const tab_ref = useRef(null);
  const [jobsList, setJobsList] = useState([]);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
  });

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

  useEffect(() => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({overall: true, pagination: false, refresh: false});
    getJobsList();
  }, [selectedTab]);

  const disableLoader = () => {
    setLoaders({overall: false, pagination: false, refresh: false});
  };

  const onRefresh = () => {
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

  const getJobsList = async () => {
    const res = await JOBS_LIST({
      navigation,
      page: pagingRef.current.page,
      jobType: tabs[selectedTab]?.type,
    });
    if (res.code == 200) {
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

  const driverView = driver => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          <Image
            source={{uri: driver.profile}}
            style={{width: 30, height: 30, borderRadius: 30 / 2}}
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

  const tabsViews = () => {
    return (
      <FlatList
        data={tabs}
        style={{
          maxHeight: 45,
          overflow: 'hidden',
          // marginVertical: 10,
          backgroundColor: colors.white,
          marginHorizontal: 10,
          borderRadius: 5,
          paddingVertical: 5,
          borderWidth: 1,
          borderColor: colors.primary + '22',
          marginTop:10
        }}
        ref={tab_ref}
        KeyExtractor={(_, index) => _?.value}
        horizontal
        contentContainerStyle={{paddingHorizontal: 5}}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => (
          <Pressable
            onPress={() => {
              tab_ref?.current?.scrollToIndex({
                index: index,
                animated: true,
                viewPosition: 0.5,
              });
              setJobsList([]);
              setSelectedTab(index);
            }}
            style={{
              borderRadius: 7,
              paddingHorizontal: 20,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor:
                index == selectedTab ? colors.primary : undefined,
            }}>
            <Regular
              fontFamily="b"
              color={index == selectedTab ? colors.white : undefined}>
              {item?.title}
            </Regular>
          </Pressable>
        )}
      />
    );
  };

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader showDrawer hideBackButton title="Jobs" />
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
            ListEmptyComponent={ !loaders?.overall ? <EmptyView/> : null}
            onEndReached={onEndReached}
            data={jobsList}
            renderItem={({item, index}) => (
              <JobView
                item={item}
                index={index}
                type={selectedTab}
                callback={callback}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 50}}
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
    </RootView>
  );
};

export default JobList;

const tabs = [
  {title: 'All', type: undefined},
  {title: 'Pending', type: 'pending'},
  {title: 'Assigned', type: 'assigned'},
  {title: 'Live', type: 'live'},
  {title: 'Completed', type: 'completed'},
  {title: 'Cancelled', type: 'cancelled'},
];
