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
  Alert,
} from 'react-native';
import {Regular, Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {
  IconButton,
  IconsBtnWithTitle,
  MyButton,
} from '../../../components/Buttons';
import {Description} from '../../../components/Typography';
import routes from '../../../navigations/routes';
import {useCallback, useEffect, useRef, useState} from 'react';
import {FETCH_ACTIVE_DRIVERS_FOR_JOB} from '../../../DAL';
import MyLoader, {SimpleLoader} from '../../../components/MyLoader';
import MyImage from '../../../components/MyImage';
import avatar from '../../../assets/icons/avatar.png';
import {useFocusEffect} from '@react-navigation/native';
import MyRefreshControl from '../../../components/MyRefreshControl';
import EmptyView from '../../../components/EmptyView';
import {SlideInRight} from 'react-native-reanimated';
import MyInputs from '../../../components/MyInputs';
import TabView from '../../../components/TabView';
import debounce from '../../../functions/debounce';
import ConfirmationModal from '../../../components/ConfirmationModal';
import {useSelector} from 'react-redux';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import strings from '../../../utils/strings';
import {internalExternalDriversList} from '../../../utils/constant';

const Driver = ({navigation, route}) => {
  const ref_confirm = useRef();
  const isFirstRender = useRef(true);
  const {vehicalCatId, driverId, jobId, callBackForSetDriver, from} =
    route?.params;
  const companySettings = useSelector(selectCompanySettings);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loader, setLoader] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [tab, setTab] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const getDrivers = async () => {
    const res = await FETCH_ACTIVE_DRIVERS_FOR_JOB({
      navigation,
      type: tab == 0 ? 'internal' : 'external',
      search: searchText,
    });
    if (res?.code == 200) {
      setDrivers(res?.drivers);
      if (!!driverId) {
        const assignedDriver = res.drivers.find(el => el.user_id == driverId);
        setSelectedDriver(assignedDriver);
      }
    }
    setLoader(false);
    setRefreshing(false);
    setSearching(false);
  };

  const driverInfo = () => {
    if (callBackForSetDriver) {
      callBackForSetDriver(selectedDriver);
      navigation.goBack();
    }
  };

  const onSubmit = () => {
    if (
      selectedDriver?.driver_type == 'internal' &&
      vehicalCatId?._id !=
        selectedDriver?.vehicle_id?.vehicle_category_info?._id
    ) {
      ref_confirm.current?.show({
        title: strings.alert,
        desc:
          'Job demands ' +
          vehicalCatId?.name +
          ' vehicle category, selected driver belongs to ' +
          selectedDriver?.vehicle_id?.vehicle_category_info?.name +
          ' category. Do you want to proceed?',
        onAgree: () => {
          route?.params?.onDriverSelect?.(selectedDriver, jobId);
          navigation.goBack();
        },
      });
    } else {
      route?.params?.onDriverSelect?.(selectedDriver, jobId);
      navigation.goBack();
    }
  };
  useFocusEffect(
    useCallback(() => {
      setDrivers([]);
      setLoader(true);
      setSearching(false);
      setRefreshing(false);
      setSearchText('');
      getDrivers();
    }, [tab]),
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setSearching(true);
    debounce(() => getDrivers(), 300);
  }, [searchText]);

  const __header = () => {
    return (
      <Flex pb={10} ph={10} style={{backgroundColor: colors.lightBG}}>
        <MyInputs
          leftIcon={() => icons.search(colors.icon, 20)}
          value={searchText}
          handleChange={setSearchText}
          placeholder={strings.searchDriversPlaceholder}
          rightIcon={() => {
            if (searching) {
              return (
                <IconButton size={22} icon={() => <SimpleLoader size={22} />} />
              );
            } else if (searchText?.length > 0) {
              return (
                <TouchableOpacity onPress={() => setSearchText('')}>
                  {icons.cross()}
                </TouchableOpacity>
              );
            } else return null;
          }}
        />
        <TabView
          list={internalExternalDriversList}
          selected={tab}
          setSelected={setTab}
        />
      </Flex>
    );
  };

  const rightView = () => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(
            tab == 1 ? routes.addExternalDriver : routes.addEditDriver,
            {callback: () => {}},
          )
        }
        style={{
          backgroundColor: colors.secondary,
          borderRadius: 5,
          paddingHorizontal: 15,
          height: 30,
          justifyContent: 'center',
          // paddingVertical: 5,
        }}>
        <Row alignItems="center">
          {icons.plus(colors.white, 18)}
          <Regular fontFamily="B" color={colors.white}>
            {strings.addDriver}
          </Regular>
        </Row>
      </TouchableOpacity>
    );
  };

  return (
    <RootView paddingHorizontal={0}>
      <Flex ph={10}>
        <MyHeader title={strings.selectDriver} rightView={!from && rightView} />
      </Flex>
      {/*=====external driver====*/}
      <Flex ph={10}>
        {/* <MyButton
          title="Select External Driver"
          letterSpacing={1}
          handlePress={() => navigation.navigate(routes.addExternalDriver)}
        /> */}
        {/* <Flex>
          <View style={{ marginVertical: 10 }}>
            <Pressable
              style={__styles.btnView}
              onPress={() =>
                navigation.navigate(routes.addExternalDriver, { jobId })
              }>
              <Title color={colors.white}>{'Select External Driver'}</Title>
            </Pressable>
          </View>
        </Flex> */}
      </Flex>
      <Flex flex={1}>
        <FlatList
          data={drivers}
          ListHeaderComponent={__header()}
          stickyHeaderIndices={[0]}
          stickyHeaderHiddenOnScroll={true}
          refreshControl={
            <MyRefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                getDrivers();
              }}
            />
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          ListEmptyComponent={!loader && <EmptyView />}
          numColumns={2}
          // style={{ paddingTop: 10 }}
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
                        onPress={() => {
                          if (item?.driver_type == 'external') {
                            navigation.navigate(routes?.externalDriverDetail, {
                              driverId: item?._id,
                              driver: item,
                            });
                          } else {
                            navigation.navigate(routes?.driverDetail, {
                              driverId: item?._id,
                            });
                          }
                        }}>
                        {icons.info(colors.secondary, 12)}
                      </TouchableOpacity>
                    </Row>
                    {item?.driver_type != 'external' && (
                      <Flex alignItems="center" ph={5}>
                        <Regular
                          style={{textAlign: 'center'}}
                          numberOfLines={1}
                          fontFamily="S">
                          {item.vehicle_id?.make +
                            ' ' +
                            item.vehicle_id?.variant +
                            ' ' +
                            item.vehicle_id?.model}
                        </Regular>
                        <Description style={{textAlign: 'center'}}>
                          ({item.vehicle_id?.vehicle_category_info?.name})
                        </Description>
                      </Flex>
                    )}
                    {item?.driver_type == 'external' &&
                      item?.contact_number && (
                        <Regular fontFamily="S">{item?.contact_number}</Regular>
                      )}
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
            title={strings.select}
            handlePress={!!from ? driverInfo : onSubmit}
          />
        </Flex>
      )}

      <ConfirmationModal ref={ref_confirm} />
    </RootView>
  );
};

const __styles = StyleSheet.create({
  profile_container: {
    // backgroundColor: "#F3DD69",
    // backgroundColor: colors.lightBG,
    backgroundColor: colors.white,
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
