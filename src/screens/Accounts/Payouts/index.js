import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {IconsBtnWithTitle} from '../../../components/Buttons';
import {colors, icons} from '../../../utils';
import routes from '../../../navigations/routes';
import {Description, Regular, Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import TabView from '../../../components/TabView';
import SeparatorView from '../../../components/SeparatorView';
import {PAYOUT_LIST} from '../../../DAL/payouts';
import MyLoader from '../../../components/MyLoader';
import {showErrorToast} from '../../../functions/showToast';
import MyRefreshControl from '../../../components/MyRefreshControl';
import FooterLoader from '../../../components/FooterLoader';
import UserImage from '../../../components/UserImage';
import dayjs from 'dayjs';
import EmptyView from '../../../components/EmptyView';

const Payouts = ({navigation}) => {
  const [tab, setTab] = useState(0);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [payoutList, setPayoutList] = useState([]);
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
  });

  const __header = () => {
    return (
      <TabView
        list={['Internal Drivers', 'External Drivers']}
        selected={tab}
        setSelected={setTab}
      />
    );
  };

  const payoutView = () => {
    return (
      <TouchableOpacity
        style={styles.payout_view_container}
        activeOpacity={0.7}
        onPress={() => navigation.navigate(routes.payoutSetail)}>
        <Flex style={styles.payout_view_wrapper} mt={20}>
          <Row style={styles.row_gap} alignItems="center">
            <Image
              source={require('../../../assets/images/profileImg.jpeg')}
              style={styles.img}
            />
            <Flex>
              <Regular fontFamily="B">Wahab Jameel</Regular>
              <Row alignItems="center">
                <Description fontSize={10}>June 1, 2024</Description>
                {/* <Flex
                  style={styles.external_view_conatiner}
                  ml={10}
                  justifyContent="center"
                  alignItems="center">
                  <Regular fontSize={10} color={colors.icons}>
                    External
                  </Regular>
                </Flex> */}
              </Row>
            </Flex>

            <Flex flex={1} justifyContent="center" alignItems="flex-end">
              <Title>£34.00</Title>
              <Flex
                mt={3}
                style={styles.paid_btn_wrapper}
                justifyContent="center"
                alignItems="center">
                <Regular color="#3DA95B">Paid</Regular>
              </Flex>
            </Flex>
          </Row>
          <SeparatorView mtb={10} height={0.3} />
          <Flex>
            <Row
              justifyContent="space-between"
              alignItems="center
        ">
              <Flex>
                <Row style={styles.row_gap} alignItems="center">
                  {icons.gbpCurrency(colors.green, 16)}
                  <Regular fontFamily="B" color={colors.green}>
                    Cash
                  </Regular>
                </Row>
              </Flex>

              {icons.right(colors.icons, 16)}
            </Row>
          </Flex>
        </Flex>

        {/* <Flex style={styles.payout_view_wrapper} mt={10}>
          <Row style={styles.row_gap} alignItems="center">
            <Image
              source={require('../../../assets/icons/avatar.png')}
              style={styles.img}
            />
            <Flex>
              <Description fontFamily="B" mb={3}>
                Haider Ali
              </Description>
              <Description fontSize={10}>Aug 4, 2025</Description>
            </Flex>
            <Flex flex={1}>
              <Row
                alignItems="center"
                justifyContent="flex-end"
                style={styles.row_gap}>
                {icons.right(colors.icons, 14)}
              </Row>
            </Flex>
          </Row>
          <SeparatorView
            height={0.3}
            backgroundColor={colors.separator}
            mtb={10}
          />
          <Flex>
            <Row
              justifyContent="space-between"
              alignItems="center
        ">
              <Flex>
                <Row style={styles.row_gap} alignItems="center">
                  {icons.gbpCurrency(colors.secondary, 20)}
                  <Title>£ 347</Title>
                </Row>
              </Flex>
              <Flex
                style={styles.paid_btn_wrapper}
                justifyContent="center"
                alignItems="center">
                <Regular color="#3DA95B">Paid</Regular>
              </Flex>
            </Row>
          </Flex>
        </Flex> */}
      </TouchableOpacity>
    );
  };

  const __renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.payout_view_container}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate(routes.payoutSetail, {
            payoutId: item?._id,
            paramsPayout: item,
            callBack: ammenList,
          })
        }>
        <Flex style={styles.payout_view_wrapper}>
          <Row style={styles.row_gap} alignItems="center">
            <UserImage
              image={item?.driver_info?.image}
              name={item?.driver_info?.first_name}
            />
            <Flex>
              <Regular fontFamily="B">
                {item?.driver_info?.first_name +
                  ' ' +
                  item?.driver_info?.last_name}
              </Regular>
              <Row alignItems="center">
                <Description fontSize={10}>
                  {dayjs(item?.createdAt).format('DD-MM-YYYY')}
                </Description>
                {/* <Flex
                  style={styles.external_view_conatiner}
                  ml={10}
                  justifyContent="center"
                  alignItems="center">
                  <Regular fontSize={10} color={colors.icons}>
                    External
                  </Regular>
                </Flex> */}
              </Row>
            </Flex>

            <Flex flex={1} justifyContent="center" alignItems="flex-end">
              <Title>£{item?.amount}.00</Title>
              <Flex
                mt={3}
                style={styles.paid_btn_wrapper}
                justifyContent="center"
                alignItems="center">
                <Regular color="#3DA95B">Paid</Regular>
              </Flex>
            </Flex>
          </Row>
          <SeparatorView mtb={10} height={0.3} />
          <Flex>
            <Row
              justifyContent="space-between"
              alignItems="center
        ">
              <Flex>
                <Row style={styles.row_gap} alignItems="center">
                  {item?.payment_method == 'cash'
                    ? icons.gbpCurrency(colors.green, 16)
                    : item?.payment_method == 'account'
                    ? icons.accountDeposit(colors.secondary, 16)
                    : icons.cheque(colors.yelow, 16)}
                  <Regular
                    fontFamily="B"
                    color={
                      item?.payment_method == 'cash'
                        ? colors.green
                        : item?.payment_method == 'account'
                        ? colors.secondary
                        : colors.yelow
                    }>
                    {item?.payment_method == 'cash'
                      ? 'Cash'
                      : item?.payment_method == 'account'
                      ? 'Account'
                      : 'Cheque'}
                  </Regular>
                </Row>
              </Flex>

              {icons.right(colors.icons, 16)}
            </Row>
          </Flex>
        </Flex>
      </TouchableOpacity>
    );
  };

  const ammenList = (Id, newPayout) => {
    try {
      console.log(Id, newPayout);
      if (tab == 0 && newPayout?.driver_info?.driver_type == 'external') {
        setTab(1);
        return;
      }
      if (tab == 1 && newPayout?.driver_info?.driver_type == 'internal') {
        setTab(0);
        return;
      }
      let index = payoutList.findIndex(el => el._id == Id);
      if (index != -1) {
        if (newPayout) {
          payoutList.splice(index, 1, newPayout);
        } else {
          payoutList.splice(index, 1);
        }
        // driver array re-render
        setPayoutList([...payoutList]);
      } else {
        setPayoutList([newPayout, ...payoutList]);
      }
    } catch (error) {
      console.log(error, 'ammenList error');
    }
  };
  const disableLoader = () => {
    setLoaders({
      overall: false,
      pagination: false,
      refresh: false,
    });
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({
      overall: false,
      pagination: false,
      refresh: true,
    });
    getPayoutList();
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({
        overall: false,
        pagination: true,
        refresh: false,
      });
      getPayoutList();
    }
  };

  const getPayoutList = async () => {
    try {
      const res = await PAYOUT_LIST({
        navigation,
        page: pagingRef.current.page,
        driver_type: tab == 0 ? 'internal' : 'external',
      });
      if (res.code == 200) {
        setPayoutList(
          pagingRef.current.page == 0
            ? res.payouts
            : [...payoutList, ...res.payouts],
        );
        let count =
          pagingRef.current.page == 0
            ? res?.payouts.length
            : res?.payouts.length + payoutList.length;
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
    } finally {
      disableLoader();
    }
  };

  useEffect(() => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setPayoutList([]);
    setLoaders({
      overall: true,
      pagination: false,
      refresh: false,
    });
    getPayoutList();
  }, [tab]);
  return (
    <RootView>
      <MyHeader title="Payouts" />

      <Flex flex={1}>
        <FlatList
          data={payoutList}
          keyExtractor={item => item?._id}
          onEndReached={onEndReached}
          ListHeaderComponent={__header()}
          renderItem={__renderItem}
          contentContainerStyle={{paddingBottom: 60}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={!loaders?.overall && <EmptyView />}
          refreshControl={
            <MyRefreshControl
              onRefresh={onRefresh}
              refreshing={loaders?.refresh}
            />
          }
          ListFooterComponent={<FooterLoader isVisible={loaders?.pagination} />}
        />
      </Flex>

      <IconsBtnWithTitle
        handlePress={() =>
          navigation.navigate(routes.addPayOut, {
            callBack: ammenList,
          })
        }
        icon={() => icons.plus(colors.white)}
        title={'Add Payout'}
      />
      <MyLoader enable={loaders.overall} />
    </RootView>
  );
};

export default Payouts;

const styles = StyleSheet.create({
  img: {
    width: 35,
    height: 35,
    borderRadius: 35 / 2,
  },
  payout_view_container: {
    // elevation: 3,
    marginTop: 10,
  },
  payout_view_wrapper: {
    borderRadius: 8,
    padding: 10,
    backgroundColor: colors.white,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
  },
  row_gap: {
    gap: 10,
  },
  paid_btn_wrapper: {
    width: 40,
    borderRadius: 40 / 2,
    backgroundColor: colors.lighGreen,
  },
  external_view_conatiner: {
    width: 50,
    borderRadius: 50 / 2,
    backgroundColor: '#F3F4F6',
  },
});
