import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {bucketUrl, colors, icons} from '../../../utils';
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Pressable,
} from 'react-native';
import {Regular, Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {IconsBtnWithTitle, MyButton} from '../../../components/Buttons';
import {Description} from '../../../components/Typography';
import routes from '../../../navigations/routes';
import {useCallback, useEffect, useState} from 'react';
import {FETCH_ACTIVE_DRIVERS_FOR_JOB} from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import MyImage from '../../../components/MyImage';
import avatar from '../../../assets/icons/avatar.png';
import {useFocusEffect} from '@react-navigation/native';
import MyRefreshControl from '../../../components/MyRefreshControl';
import EmptyView from '../../../components/EmptyView';
import {SlideInRight} from 'react-native-reanimated';

const Driver = ({navigation, route}) => {
  const {jobId, catId, driverId} = route?.params;
  console.log('driver__', driverId);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loader, setLoader] = useState(false);
  console.log(selectedDriver, 'selectedDriver_____');

  const getDrivers = async refresh => {
    if (!refresh) {
      setLoader(true);
    }
    const res = await FETCH_ACTIVE_DRIVERS_FOR_JOB({navigation, cetId: catId});
    if (res?.code == 200) {
      setDrivers(res?.drivers);
      if (!!driverId) {
        const assignedDriver = res.drivers.find(el => el.user_id == driverId);
        setSelectedDriver(assignedDriver);
      }
    }
    setLoader(false);
  };

  // useFocusEffect(() => {
  //     getDrivers();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      getDrivers();
    }, []),
  );

  return (
    <RootView paddingHorizontal={0}>
      <Flex ph={10}>
        <MyHeader title="Select Driver" />
      </Flex>
      {/*=====external driver====*/}
      <Flex ph={10}>
        {/* <MyButton
          title="Select External Driver"
          letterSpacing={1}
          handlePress={() => navigation.navigate(routes.addExternalDriver)}
        /> */}
        <Flex>
          <View style={{marginVertical: 10}}>
            <Pressable
              style={__styles.btnView}
              onPress={() =>
                navigation.navigate(routes.addExternalDriver, {jobId})
              }>
              <Title color={colors.white}>{'Select External Driver'}</Title>
            </Pressable>
          </View>
        </Flex>
      </Flex>
      <Flex flex={1}>
        <FlatList
          data={drivers}
          refreshControl={
            <MyRefreshControl onRefresh={() => getDrivers(true)} />
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          ListEmptyComponent={!loader && <EmptyView />}
          numColumns={2}
          style={{paddingTop: 10}}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 60}}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={({item, index}) => (
            <View style={{flex: 1 / 2}}>
              <TouchableOpacity
                onPress={() => setSelectedDriver(item)}
                // onPress={() => navigation.navigate(routes.driverDetail, { item })}
                style={[
                  __styles.profile_container,
                  {
                    marginLeft: index % 2 == 0 ? 10 : 5,
                    marginRight: index % 2 != 0 ? 10 : 5,
                  },
                ]}>
                <View style={{position: 'absolute', left: 10, top: 10}}>
                  <Flex alignItems="flex-end">
                    <TouchableOpacity
                      hitSlop={{left: 20, right: 20, top: 20, bottom: 20}}
                      onPress={() => setSelectedDriver(item)}>
                      {selectedDriver?._id == item._id
                        ? icons.circleSelected(colors.primary)
                        : icons.circle()}
                    </TouchableOpacity>
                  </Flex>
                </View>

                {/* <View style={{ position: "absolute", right: 10, bottom: 10 }}>
							
							</View> */}
                <Flex alignItems="center">
                  <View>
                    <MyImage
                      source={
                        item?.image ? {uri: bucketUrl + item?.image} : avatar
                      }
                      style={{width: 50, height: 50}}
                      imageStyle={{borderRadius: 50 / 2}}
                    />
                  </View>
                  <Flex alignItems="center" mt={10}>
                    <Row alignItems="center">
                      <Regular fontFamily="B" color={colors.primary}>
                        {item.first_name} {item.last_name}
                      </Regular>
                      <TouchableOpacity
                        hitSlop={{top: 20, left: 20, right: 20, bottom: 20}}
                        style={{marginLeft: 5}}
                        onPress={() =>
                          navigation.navigate(routes?.driverDetail, {
                            driverId: item?._id,
                          })
                        }>
                        {icons.info(colors.secondary, 12)}
                      </TouchableOpacity>
                    </Row>

                    <Regular fontFamily="S">
                      {item.vehicle_id?.make +
                        ' ' +
                        item.vehicle_id?.variant +
                        ' ' +
                        item.vehicle_id?.model}
                    </Regular>
                    <Description>
                      ({item.vehicle_id?.vehicle_category_info?.name})
                    </Description>
                  </Flex>
                </Flex>
              </TouchableOpacity>
            </View>
          )}
        />
        <MyLoader enable={loader} />
      </Flex>

      {!!selectedDriver && (
        <Flex ph={10} pb={5}>
          <MyButton
            title="Select"
            handlePress={() => {
              console.log(route?.params, 'route?.params');
              route?.params?.onDriverSelect?.(selectedDriver);
              navigation.goBack();
            }}
          />
        </Flex>
      )}
    </RootView>
  );
};

const __styles = StyleSheet.create({
  profile_container: {
    // backgroundColor: "#F3DD69",
    backgroundColor: colors.lightBG,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    // marginHorizontal: 10,

    borderRadius: 10,

    // marginTop: 15
    // marginTop: 5
  },
  btnView: {
    backgroundColor: colors.secondary,
    borderRadius: 20,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 5,
  },
});

export default Driver;
