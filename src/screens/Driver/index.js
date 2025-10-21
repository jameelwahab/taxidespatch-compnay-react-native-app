import {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import {DRIVERS_LIST} from '../../DAL';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {IconButton, IconsBtnWithTitle} from '../../components/Buttons';
import EmptyView from '../../components/EmptyView';
import FooterLoader from '../../components/FooterLoader';
import MyHeader from '../../components/MyHeader';
import MyImage from '../../components/MyImage';
import MyLoader, {SimpleLoader} from '../../components/MyLoader';
import MyRefreshControl from '../../components/MyRefreshControl';
import RootView from '../../components/RootView';
import {Description, Regular} from '../../components/Typography';
import {showErrorToast} from '../../functions/showToast';
import routes from '../../navigations/routes';
import {bucketUrl, colors, icons} from '../../utils';
import UserAvatar from '../../components/UserAvatar';
import {useSelector} from 'react-redux';
import {selectUser} from '../../redux/reducers/userSlice';
import TabView from '../../components/TabView';
import MyInputs from '../../components/MyInputs';
import debounce from '../../functions/debounce';
import {selectCompanySettings} from '../../redux/reducers/companySettingsSlice';
import strings from '../../utils/strings';
import {internalExternalDriversList} from '../../utils/constant';

const Driver = ({navigation}) => {
  const isFirstRender = useRef(true);
  const {user} = useSelector(selectUser);
  const companySettings = useSelector(selectCompanySettings);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
    searching: false,
  });
  const [drivers, setDrivers] = useState([]);
  const [tab, setTab] = useState(0);
  const [searchText, setSearchText] = useState('');

  const ammenList = (Id, newdriver) => {
    try {
      console.log(Id, newdriver);
      let index = drivers.findIndex(el => el._id == Id);
      if (index != -1) {
        if (newdriver) {
          drivers.splice(index, 1, newdriver);
        } else {
          drivers.splice(index, 1);
        }
        // driver array re-render
        setDrivers([...drivers]);
      } else {
        setDrivers([newdriver, ...drivers]);
      }
    } catch (error) {
      console.log(error, 'ammenList error');
    }
  };

  const disableLoader = () => {
    setLoaders({
      searching: false,
      overall: false,
      pagination: false,
      refresh: false,
    });
  };

  const onRefresh = () => {
    setLoaders({
      searching: false,
      overall: false,
      pagination: false,
      refresh: true,
    });
    getDriversListFromServer();
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({
        searching: false,
        overall: false,
        pagination: true,
        refresh: false,
      });
      getDriversListFromServer();
    }
  };

  const getDriversListFromServer = async () => {
    let res = await DRIVERS_LIST({
      navigation,
      page: pagingRef.current.page,
      searchText: searchText,
      type: tab == 0 ? 'internal' : 'external',
    });
    if (res.code == 200) {
      setDrivers(
        pagingRef.current.page == 0
          ? res.drivers
          : [...drivers, ...res.drivers],
      );
      let count =
        pagingRef.current.page == 0
          ? res?.drivers.length
          : res?.drivers.length + drivers.length;
      if (count < res?.count) {
        pagingRef.current.page++;
        pagingRef.current.canLoadMore = true;
      } else {
        pagingRef.current.canLoadMore = false;
      }
      disableLoader();
    } else {
      disableLoader();
      showErrorToast(res.message);
    }
  };

  const callApi = (isSearching = false) => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({
      searching: isSearching,
      pagination: false,
      refresh: false,
      overall: !isSearching,
    });
    getDriversListFromServer();
  };

  useEffect(() => {
    setDrivers([]);
    callApi();
  }, [tab]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    debounce(() => {
      callApi(true);
    }, 500);
  }, [searchText]);

  const __renderItem = ({item, index}) => {
    return (
      <View
        style={{
          flex: 1 / 2,
          marginLeft: index % 2 == 0 ? 5 : 5,
          marginRight: index % 2 != 0 ? 5 : 5,
        }}>
        <TouchableOpacity
          onPress={() => {
            if (item?.driver_type == 'external') {
              navigation.navigate(routes.externalDriverDetail, {
                callback: ammenList,
                driverId: item?._id,
                driver: item,
              });
            } else {
              navigation.navigate(routes.driverDetail, {
                callback: ammenList,
                driverId: item?._id,
              });
            }
          }}
          style={__styles.profile_container}>
          <View style={{position: 'absolute', right: 10, top: 10}}>
            <Flex alignItems="flex-end">{icons.right(undefined, 12)}</Flex>
          </View>
          <Flex alignItems="center">
            <View>
              {!!item?.image ? (
                <MyImage
                  source={{uri: bucketUrl + item?.image}}
                  style={{width: 50, height: 50}}
                  imageStyle={{borderRadius: 50 / 2}}
                />
              ) : (
                <UserAvatar
                  first_name={item.first_name}
                  last_name={item.last_name}
                />
              )}
            </View>
            <Flex alignItems="center" mt={10}>
              <Regular fontFamily="B" color={colors.primary}>
                {item?.first_name + ' ' + item?.last_name}
              </Regular>
              {/* <Description>{item?.contact_number}</Description> */}
              {item?.driver_type != 'external' && (
                <>
                  <Description numberOfLines={1} fontFamily="b">
                    {item?.vehicle_id?.make +
                      ' ' +
                      item?.vehicle_id?.model +
                      ' ' +
                      item?.vehicle_id?.variant}
                  </Description>
                  <Description>
                    ({item.vehicle_id?.vehicle_category_info?.name})
                  </Description>
                </>
              )}
            </Flex>
          </Flex>
          {/* <Flex mt={10} alignItems="flex-end" >
					<Row alignItems="center">
						<Description  color={colors.text}>View Detail</Description>
						{icons.right(colors.text,15)}
					</Row>
				</Flex> */}

          <Flex mt={10}>
            <Row justifyContent="space-between" alignItems="center">
              <Description fontFamily="B" color={colors.border}>
                {strings.totalEarnings}
              </Description>
              <Description fontFamily="B">{`${
                companySettings.currency == strings.USD
                  ? strings.USD
                  : strings.GBP
              }${item?.total_earnings}`}</Description>
            </Row>
            <Row
              justifyContent="space-between"
              marginTop={5}
              alignItems="center">
              <Description fontFamily="B" color={colors.border}>
                {strings.totalPaid}
              </Description>
              <Description fontFamily="B">{`${
                companySettings.currency == strings.USD
                  ? strings.USD
                  : strings.GBP
              }${item?.total_paid}`}</Description>
            </Row>
            <Row
              justifyContent="space-between"
              marginTop={5}
              alignItems="center">
              <Description fontFamily="B" color={colors.border}>
                {strings.remaining}
              </Description>
              <Description fontFamily="B">{`${
                companySettings.currency == strings.USD
                  ? strings.USD
                  : strings.GBP
              }${item?.remaining}`}</Description>
            </Row>
          </Flex>
        </TouchableOpacity>
      </View>
    );
  };

  const __header = () => {
    return (
      <Flex pb={10} style={{backgroundColor: colors.lightBG}}>
        <MyInputs
          leftIcon={() => icons.search(colors.icon, 20)}
          value={searchText}
          handleChange={setSearchText}
          placeholder={strings.searchDriversPlaceholder}
          rightIcon={() => {
            if (loaders?.searching) {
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

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader
        title={strings.drivers}
        hideBackButton
        showDrawer
        notificationView={true}
        rightIconOnPress={() => navigation.navigate(routes.notification)}
        redDot={user.unread_count > 0}
      />

      <Flex flex={1}>
        <FlatList
          refreshControl={
            <MyRefreshControl
              refreshing={loaders?.refresh}
              onRefresh={onRefresh}
            />
          }
          stickyHeaderIndices={[0]}
          stickyHeaderHiddenOnScroll={true}
          data={drivers}
          ItemSeparatorComponent={<View style={{height: 10}} />}
          numColumns={2}
          onEndReached={onEndReached}
          style={{marginHorizontal: 5}}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 10}}
          KeyExtractor={(item, index) => item?._id}
          renderItem={__renderItem}
          ListEmptyComponent={!loaders?.overall && <EmptyView />}
          ListFooterComponent={<FooterLoader isVisible={loaders.pagination} />}
          ListHeaderComponent={__header()}
        />
      </Flex>

      <IconsBtnWithTitle
        handlePress={() =>
          navigation.navigate(
            tab ? routes?.addExternalDriver : routes.addEditDriver,
            {callback: ammenList},
          )
        }
        icon={() => icons.plus(colors.white)}
        color={colors.secondary}
        title={strings.addDriver}
      />

      <MyLoader enable={loaders.overall} />
    </RootView>
  );
};

const __styles = StyleSheet.create({
  profile_container: {
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 10,
  },
});

export default Driver;
