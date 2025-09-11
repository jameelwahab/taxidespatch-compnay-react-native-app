import {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {DRIVERS_LIST} from '../../DAL';
import {Flex} from '../../UIComponents/FlexViews';
import avatar from '../../assets/icons/avatar.png';
import {IconsBtnWithTitle} from '../../components/Buttons';
import EmptyView from '../../components/EmptyView';
import FooterLoader from '../../components/FooterLoader';
import MyHeader from '../../components/MyHeader';
import MyImage from '../../components/MyImage';
import MyLoader from '../../components/MyLoader';
import MyRefreshControl from '../../components/MyRefreshControl';
import RootView from '../../components/RootView';
import {Description, Regular} from '../../components/Typography';
import {showErrorToast} from '../../functions/showToast';
import routes from '../../navigations/routes';
import {bucketUrl, colors, icons} from '../../utils';
import UserAvatar from '../../components/UserAvatar';
import {useSelector} from 'react-redux';
import {selectUser} from '../../redux/reducers/userSlice';

const Driver = ({navigation}) => {
  const {user} = useSelector(selectUser);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
  });
  const [drivers, setDrivers] = useState([]);

  const ammenList = (Id, newdriver) => {
    console.log(Id, newdriver);
    let index = drivers.findIndex(el => el._id == Id);
    if (index != -1) {
      if (newdriver) {
        console.log(newdriver, 'newdriver');
        drivers.splice(index, 1, newdriver);
      } else {
        drivers.splice(index, 1);
      }
      // console.log(drivers,"drivers")
      setDrivers([...drivers]);
    } else {
      setDrivers([newdriver, ...drivers]);
    }
  };

  const disableLoader = () => {
    setLoaders({overall: false, pagination: false, refresh: false});
  };

  const onRefresh = () => {
    setLoaders({overall: false, pagination: false, refresh: true});
    getDriversListFromServer();
  };
  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({overall: false, pagination: true, refresh: false});
      getDriversListFromServer();
    }
  };

  const getDriversListFromServer = async () => {
    let res = await DRIVERS_LIST({
      navigation,
      page: pagingRef.current.page,
      searchText: '',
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

  useEffect(() => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({pagination: false, refresh: false, overall: true});
    getDriversListFromServer();
  }, []);

  const __renderItem = ({item, index}) => {
    return (
      <View
        style={{
          flex: 1 / 2,
          marginLeft: index % 2 == 0 ? 5 : 5,
          marginRight: index % 2 != 0 ? 5 : 5,
        }}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(routes.driverDetail, {
              callback: ammenList,
              driverId: item?._id,
            })
          }
          style={__styles.profile_container}>
          <View style={{position: 'absolute', right: 10, top: 10}}>
            <Flex alignItems="flex-end">{icons.right(undefined, 12)}</Flex>
          </View>
          <Flex alignItems="center">
            <View>
              {item?.image != null ? (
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
              <Description>{item?.contact_number}</Description>
              <Description numberOfLines={1} fontFamily="b">
                {item?.vehicle_id?.make +
                  ' ' +
                  item?.vehicle_id?.model +
                  ' ' +
                  item?.vehicle_id?.variant}
              </Description>
            </Flex>
          </Flex>
          {/* <Flex mt={10} alignItems="flex-end" >
					<Row alignItems="center">
						<Description  color={colors.text}>View Detail</Description>
						{icons.right(colors.text,15)}
					</Row>
				</Flex> */}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader
        title="Drivers"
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
          data={drivers}
          ItemSeparatorComponent={<View style={{height: 10}} />}
          numColumns={2}
          onEndReached={onEndReached}
          style={{marginHorizontal: 5, paddingTop: 10}}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 60}}
          KeyExtractor={(item, index) => item?._id}
          renderItem={__renderItem}
          ListEmptyComponent={!loaders?.overall && <EmptyView />}
          ListFooterComponent={<FooterLoader isVisible={loaders.pagination} />}
        />
      </Flex>

      <IconsBtnWithTitle
        handlePress={() =>
          navigation.navigate(routes.addEditDriver, {callback: ammenList})
        }
        icon={() => icons.plus(colors.white)}
        color={colors.secondary}
        // style={{ position: "absolute", bottom: 20, right: 20 }}
        title="Add Driver"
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
    // borderWidth: 1,
    // borderColor: colors.primary + "22"
  },
});

export default Driver;
