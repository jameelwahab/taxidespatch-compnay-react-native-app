import {View, Text, FlatList} from 'react-native';
import React, {useEffect, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {Regular} from '../../../components/Typography';
import {colors, icons} from '../../../utils';
import {GET_JOB_TRACKING_HISTORY} from '../../../DAL';
import dayjs from 'dayjs';
import MyLoader from '../../../components/MyLoader';
import {status} from '../../../utils/constant';
import strings from '../../../utils/strings';

const Tracking = ({navigation, route}) => {
  const {jobId} = route?.params;
  const [list, setList] = useState([]);
  const [loader, setLoader] = useState(false);

  const getJobTrackingHistory = async () => {
    setLoader(true);
    const res = await GET_JOB_TRACKING_HISTORY({navigation, jobId: jobId});
    if (res.code == 200) {
      setList(res?.jobs);
      // setList(res?.jobs?.slice().reverse());
    }
    setLoader(false);
  };

  useEffect(() => {
    getJobTrackingHistory();
  }, []);

  const routeView = (item, index) => {
    return (
      <View style={{width: 20, marginLeft: 5, alignItems: 'center'}}>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor:
              index == 0
                ? colors.lightBG
                : list[index - 1]?.completed
                ? colors.secondary
                : colors.icons,
            flex: 1,
          }}
        />
        <View
          style={{
            width: 20,
            height: 20,
            borderRadius: 20 / 2,
            borderWidth: 2,
            borderColor: colors.secondary,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {/* {item?.completed && */}
          <View
            style={{
              height: 10,
              width: 10,
              borderRadius: 10 / 2,
              backgroundColor: colors.secondary,
            }}
          />
          {/* } */}
        </View>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor:
              index == list.length - 1 ? colors.lightBG : colors.secondary,
            flex: 1,
          }}
        />
      </View>
    );
  };

  const __renderItem = ({item, index}) => {
    return (
      <View style={{}}>
        <Row style={{}}>
          {routeView(item, index)}
          <Flex justifyContent="center" ml={10} flex={0.3}>
            <Regular fontFamily="B">
              {dayjs(item?.date).format('hh:mm A')}
            </Regular>
            <Regular>{dayjs(item?.date).format('MMM DD')}</Regular>
          </Flex>
          <Flex mt={15} flex={0.8}>
            <Row>
              {/* <View style={{ marginTop: 2 }}>
              {icons.location(colors.dropPointer, 16)}
            </View> */}
              <Flex flex={1}>
                <Regular fontSize={15} fontFamily="B" color={colors.primary}>
                  {item?.route_status == 'heading_toward' ||
                  item?.route_status == 'reached'
                    ? status[item?.route_status + '_' + item?.route?.purpose]
                    : status[item?.route_status]}
                </Regular>
                <Regular>{item?.route?.location?.address}</Regular>
              </Flex>
            </Row>
          </Flex>
        </Row>
      </View>
    );
  };

  return (
    <RootView>
      <MyHeader title={strings.trackDriver} />
      <Flex flex={1}>
        <FlatList
          data={list}
          contentContainerStyle={{paddingTop: 10}}
          renderItem={__renderItem}
          showsVerticalScrollIndicator={false}
        />

        <MyLoader enable={loader} />
      </Flex>
    </RootView>
  );
};

export default Tracking;
