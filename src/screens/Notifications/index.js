import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MyRefreshControl from '../../components/MyRefreshControl';
import EmptyView from '../../components/EmptyView';
import {Description, Title} from '../../components/Typography';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {useEffect, useRef, useState} from 'react';
import {colors, icons} from '../../utils';
import MyLoader from '../../components/MyLoader';
import {SwipeListView} from 'react-native-swipe-list-view';
import notifee from '@notifee/react-native';
import UserImage from '../../components/UserImage';
import {
  DELETE_NOTIFICATION,
  NOTIFICATION_LIS,
  READ_ALL_NOTIFICATIONS,
  READ_NOTIFICATION,
} from '../../DAL/notification';
import dayjs from 'dayjs';
import routes from '../../navigations/routes';
import FooterLoader from '../../components/FooterLoader';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../redux/reducers/userSlice';
import ConfirmationModal from '../../components/ConfirmationModal';

const Notification = ({navigation}) => {
  const rowRef = useRef({});
  const ref_confirm = useRef();
  const dispatch = useDispatch();
  const {user} = useSelector(selectUser);
  const pagingRef = useRef({
    canLoadMore: true,
    page: 0,
  });
  const [notificationList, setNotificationList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pagination, setPagination] = useState(false);

  //   render notification list
  const __notificationlist = ({item}) => {
    return (
      <View>
        <TouchableOpacity
          onPress={() => {
            closeAllRows();
            notificationStatusUpdater(item?._id);
            setTimeout(() => {
              navigation.navigate(routes.jobDetail, {
                jobId: item.module_id,
              });
            }, 200);
          }}
          style={{
            padding: 15,
            backgroundColor: item?.is_read ? '#FFFFFF' : '#f2f1f6',
          }}
          activeOpacity={1}>
          <Row style={{gap: 15}} alignItems="center">
            <UserImage
              image={item?.driver_info?.image}
              size={40}
              borderWidth={0}
              name={item?.driver_info?.name}
            />
            <Flex style={{flex: 1}}>
              <Title>{item?.title}</Title>
              <Description>{item?.description} </Description>
              <Description
                fontFamily=""
                style={{marginTop: 10, fontWeight: '600'}}>
                {dayjs(item.createdAt).format('DD-MM-YYYY  hh:mm A')}
              </Description>
            </Flex>
            {!item?.is_read && (
              <View
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 20,
                  backgroundColor: '#0b8cfc',
                }}
              />
            )}
          </Row>
        </TouchableOpacity>
        <View style={{width: '100%', height: 1, backgroundColor: '#e0e2e4'}} />
      </View>
    );
  };

  const __hiddenItem = ({item}) => {
    return (
      <Row justifyContent="flex-end" style={{height: '100%'}}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.hiddenBtnWrapper}
          onPress={() => {
            deleteNotificationAlert(item);
          }}>
          {icons.trashFilled(colors.white, 25)}
        </TouchableOpacity>
      </Row>
    );
  };

  const closeAllRows = () => {
    Object.values(rowRef.current).forEach(ref => {
      ref?.closeRow();
    });
  };

  // refresh
  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setRefreshing(true);
    getNotificationList();
    return null;
  };

  // reached end
  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      getNotificationList();
      setPagination(true);
    }
  };

  // get notification list
  const getNotificationList = async () => {
    try {
      const res = await NOTIFICATION_LIS({
        navigation,
        page: pagingRef.current.page,
      });
      if (res.code === 200) {
        notifee.setBadgeCount(res?.unread_count || 0);
        setNotificationList(
          pagingRef.current.page == 0
            ? res?.notifications
            : [...notificationList, ...res.notifications],
        );
      }

      let count =
        pagingRef.current.page == 0
          ? res?.notifications.length
          : res?.notifications.length + notificationList.length;
      if (count < res?.count) {
        pagingRef.current.page++;
        pagingRef.current.canLoadMore = true;
      } else {
        pagingRef.current.canLoadMore = false;
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
      setPagination(false);
    }
  };

  // notification status updater
  const notificationStatusUpdater = async id => {
    const notification = notificationList.find(notifi => notifi._id == id);
    if (notification.is_read) return;
    const updatedNotificationList = notificationList.map(el =>
      el._id == id ? {...el, is_read: true} : el,
    );
    setNotificationList(updatedNotificationList);
    await READ_NOTIFICATION({navigation, id: id});
    notifee.getBadgeCount().then(count => {
      notifee.setBadgeCount(count > 0 ? count - 1 : 0);
    });
  };

  const markAllAsReadAlert = () => {
    // Alert.alert(
    //   'Mark all as read',
    //   'Are you sure you want to mark all notifications as read?',
    //   [
    //     {
    //       text: 'Cancel',
    //     },
    //     {
    //       text: 'Yes, Mark All',
    //       onPress: markAllAsRead,
    //     },
    //   ],
    //   {cancelable: true},
    // );
    ref_confirm?.current?.show({
      title: 'Mark all as read',
      desc: 'Are you sure you want to mark all notifications as read?',
      onAgree: markAllAsRead,
    });
  };

  const markAllAsRead = async () => {
    const updatedNotificationList = notificationList.map(notife => ({
      ...notife,
      is_read: true,
    }));
    setNotificationList(updatedNotificationList);
    let res = await READ_ALL_NOTIFICATIONS({});
    if (res.code == 200) {
      notifee.setBadgeCount(0);
      dispatch(
        setUser({
          ...user,
          unread_count: 0,
        }),
      );
    }
  };

  const deleteNotificationAlert = notification => {
    Alert.alert('Delete', 'Are you sure you want to delete notification?', [
      {text: 'No', onPress: () => rowRef.current[notification._id]?.closeRow()},
      {
        text: 'Yes',
        style: 'destructive',
        onPress: () => deleteNotification(notification),
      },
    ]);
  };

  const deleteNotification = async notification => {
    const updatedNotificationList = notificationList.filter(
      notifi => notifi._id != notification._id,
    );
    setNotificationList(updatedNotificationList);
    if (notification?.is_read === false) {
      notifee.getBadgeCount().then(count => {
        notifee.setBadgeCount(count > 0 ? count - 1 : 0);
      });
    }
    await DELETE_NOTIFICATION({id: notification._id});
  };

  useEffect(() => {
    setLoading(true);
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    getNotificationList();
  }, []);

  return (
    <RootView paddingHorizontal={0}>
      {/*=====header=====*/}
      <View style={{paddingHorizontal: 10}}>
        <MyHeader
          title="Notifications"
          markAllAsRead
          rightIconOnPress={markAllAsReadAlert}
        />
      </View>

      {/*=====notification list=====*/}
      <SwipeListView
        onRowOpen={(rowKey, rowMap) => {
          rowRef.current[rowKey] = rowMap[rowKey];
        }}
        onRowClose={rowKey => {
          delete rowRef.current[rowKey];
        }}
        refreshControl={
          <MyRefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        data={notificationList}
        onEndReached={onEndReached}
        keyExtractor={item => item._id}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading && <EmptyView />}
        renderItem={__notificationlist}
        renderHiddenItem={__hiddenItem}
        rightOpenValue={-90}
        stopRightSwipe={-90}
        disableRightSwipe={true}
        closeOnRowBeginSwipe={true}
        ListFooterComponent={<FooterLoader isVisible={pagination} />}
      />

      <ConfirmationModal ref={ref_confirm} />

      {/*======loader=====*/}
      <MyLoader enable={loading} />
    </RootView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  notificationbanner_container: {
    borderWidth: 0.3,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  title: {
    marginBottom: 5,
  },
  notificationbanner_btn_decline: {
    flex: 1,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0.3,
    borderColor: 'silver',
    backgroundColor: colors.tomato,
    marginHorizontal: 20,
  },
  notificationbanner_btn_accept: {
    flex: 1,
    backgroundColor: '#04A96D',
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 20,
  },
  // hiddent btn style
  hiddenBtnWrapper: {
    width: 90,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
