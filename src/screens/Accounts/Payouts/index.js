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
import {IconButton, IconsBtnWithTitle} from '../../../components/Buttons';
import {colors, icons} from '../../../utils';
import routes from '../../../navigations/routes';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import TabView from '../../../components/TabView';
import SeparatorView from '../../../components/SeparatorView';
import {DELETE_PAYOUT, PAYOUT_LIST} from '../../../DAL/payouts';
import MyLoader, {SimpleLoader} from '../../../components/MyLoader';
import {showErrorToast} from '../../../functions/showToast';
import MyRefreshControl from '../../../components/MyRefreshControl';
import FooterLoader from '../../../components/FooterLoader';
import UserImage from '../../../components/UserImage';
import dayjs from 'dayjs';
import EmptyView from '../../../components/EmptyView';
import OptionModal from '../../../components/OptionModal';
import ConfirmationModal from '../../../components/ConfirmationModal';
import {ref} from 'yup';
import {receiptOptionList} from '../../../utils/constant';
import CreatePdf from '../../../functions/CreatePdf';
import downloadFile from '../../../functions/downloadFile';
import MyChip from '../../../components/MyChip';
import MyInputs from '../../../components/MyInputs';
import debounce from '../../../functions/debounce';
import LinearGradient from 'react-native-linear-gradient';
import {useSelector} from 'react-redux';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';

const Payouts = ({navigation, route}) => {
  const [tab, setTab] = useState(0);
  const companySettings = useSelector(selectCompanySettings);
  const ref_options = useRef();
  const ref_confirm = useRef();
  const isFirstRender = useRef(true);
  const ref_filter = useRef({
    startDate: '',
    endDate: '',
  });
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [payoutList, setPayoutList] = useState([]);
  const [selectedPayout, setSelectedPayout] = useState();
  const [searchText, setSearchText] = useState('');
  const [payoutSummary, setPayoutSumary] = useState('');
  const [filters, setFilters] = useState({
    filterActive: '',
    startDate: '',
    endDate: '',
    filterType: '',
  });
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
    searching: false,
  });

  const __header = () => {
    return (
      <Flex pb={10} style={{backgroundColor: colors.lightBG}}>
        <MyInputs
          leftIcon={() => icons.search(colors.icon, 20)}
          value={searchText}
          handleChange={setSearchText}
          placeholder={'Search Drivers...'}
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
        {/* <Flex mt={10}>
          <LinearGradient
            style={styles.earning_states_container}
            colors={['#c8e6c9', '#ecf6e5']}>
            <Title>Earnings</Title>
            <Row justifyContent="space-between" marginTop={5}>
              <Regular>Total Earnings</Regular>
              <Regular>£{payoutSummary?.total_earnings ?? '00.00'}</Regular>
            </Row>
            <Row justifyContent="space-between" marginTop={5}>
              <Regular>Total Paid</Regular>
              <Regular>£{payoutSummary?.total_paid ?? '00.00'}</Regular>
            </Row>
            <Row justifyContent="space-between" marginTop={5}>
              <Regular>Total</Regular>
              <Regular>£{payoutSummary?.remaining ?? '00.00'}</Regular>
            </Row>
          </LinearGradient>
        </Flex> */}
      </Flex>
    );
  };

  const earningsView = () => {
    return (
      <LinearGradient
        style={styles.earning_states_container}
        colors={['#c8e6c9', '#ecf6e5']}>
        <Flex style={{padding: 10}}>
          <Image
            source={require('../../../assets/icons/moneygbp.png')}
            style={[
              // StyleSheet.absoluteFillObject,
              {
                width: 25,
                height: 25,
                position: 'absolute',
                resizeMode: 'contain',
                opacity: 0.1,
                right: 11,
                top: 10,
              },
            ]}
          />
          <Heading fontSize={16}>Amount</Heading>
          <Row justifyContent="space-between" marginTop={5}>
            <Heading fontSize={12}>Total</Heading>
            <Regular fontSize={12}>
              {`${companySettings.currency == '$' ? '$' : '£'}${
                payoutSummary?.total_earnings != null
                  ? Math.round(Number(payoutSummary.total_earnings))
                  : '00'
              }`}
            </Regular>
          </Row>
          <Row justifyContent="space-between" marginTop={5}>
            <Heading fontSize={12}>Total Paid</Heading>
            <Regular fontSize={12}>
              {`${companySettings.currency == '$' ? '$' : '£'}${
                payoutSummary?.total_earnings != null
                  ? Math.round(Number(payoutSummary.total_paid))
                  : '00'
              }`}
            </Regular>
          </Row>
          <Row justifyContent="space-between" marginTop={5}>
            <Heading fontSize={12}>Remaining</Heading>
            <Regular fontSize={12}>
              {`${companySettings.currency == '$' ? '$' : '£'}${
                payoutSummary?.total_earnings != null
                  ? Math.round(Number(payoutSummary.remaining))
                  : '00'
              }`}
            </Regular>
          </Row>
        </Flex>
      </LinearGradient>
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
          {/* <Row justifyContent="flex-end" marginTop={5}>
            <TouchableOpacity
              style={styles.threeDots_wrapper}
              onPress={() => {
                setSelectedPayout(item);
                ref_options?.current?.openModal(receiptOptionList);
              }}>
              {icons.threeDots(colors.icons, 14)}
            </TouchableOpacity>
          </Row> */}
          <Flex>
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

                <Flex
                  mt={5}
                  style={[
                    styles.external_view_conatiner,
                    {
                      backgroundColor:
                        item?.driver_info?.driver_type == 'internal' &&
                        colors.secondaryLight,
                    },
                  ]}
                  justifyContent="center"
                  alignItems="center">
                  <Regular
                    fontFamily="B"
                    fontSize={10}
                    color={
                      item?.driver_info?.driver_type == 'internal'
                        ? colors.secondary
                        : colors.icons
                    }
                    style={{textTransform: 'capitalize'}}>
                    {item?.driver_info?.driver_type}
                  </Regular>
                </Flex>
              </Flex>

              <Flex flex={1} justifyContent="center" alignItems="flex-end">
                <Title>
                  {`${companySettings.currency == '$' ? '$' : '£'}${
                    item?.amount
                  }`}
                  .00
                </Title>
                {/* <Flex
                  mt={3}
                  style={styles.paid_btn_wrapper}
                  justifyContent="center"
                  alignItems="center">
                  <Regular color="#3DA95B">Paid</Regular>
                </Flex> */}
                <Description fontSize={10}>
                  {dayjs(item?.date).format('DD-MM-YYYY')}
                </Description>
              </Flex>
            </Row>
            <SeparatorView mtb={10} height={0.5} />
            <Flex>
              <Row
                justifyContent="space-between"
                alignItems="center
        ">
                <Flex>
                  <Row style={styles.row_gap} alignItems="center">
                    {item?.payment_method == 'cash'
                      ? icons.gbpCurrency(colors.green, 14)
                      : item?.payment_method == 'account'
                      ? icons.accountDeposit(colors.secondary, 14)
                      : icons.cheque(colors.yelow, 14)}
                    <Regular
                      fontFamily="B"
                      fontSize={10}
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
        </Flex>
      </TouchableOpacity>
    );
  };

  const filtersView = () => {
    if (!filters.filterActive) return null;
    return (
      <Row alignItems="center" marginTop={10}>
        <Regular>Filtered by: </Regular>
        <MyChip
          title={
            filters?.filterType?.title && filters?.startDate
              ? `${filters?.filterType?.title} ${dayjs(
                  filters.startDate,
                ).format('MMM DD, YYYY')} - ${dayjs(filters.endDate).format(
                  'MMM DD, YYYY',
                )}`
              : filters?.filterType?.title && !filters?.startDate
              ? filters.filterType.title
              : `${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
                  filters.endDate,
                ).format('MMM DD, YYYY')}`
          }
          onPress={removeFilter}
        />
      </Row>
    );
  };

  const ammenList = (Id, newPayout) => {
    try {
      console.log(Id, newPayout);
      // if (tab == 0 && newPayout?.driver_info?.driver_type == 'external') {
      //   setTab(1);
      //   return;
      // }
      // if (tab == 1 && newPayout?.driver_info?.driver_type == 'internal') {
      //   setTab(0);
      //   return;
      // }
      let index = payoutList.findIndex(el => el._id == Id);
      if (index != -1) {
        if (newPayout) {
          payoutList.splice(index, 1, newPayout);
        } else {
          payoutList.splice(index, 1);
        }
        // payouts array re-render
        setPayoutList([...payoutList]);
      } else {
        setPayoutList([newPayout, ...payoutList]);
      }
    } catch (error) {
      console.log(error, 'ammenList error');
    }
  };

  const callBackFilter = value => {
    setFilters({
      startDate: value.startDate,
      endDate: value.endDate,
      filterType: value.type,
      filterActive: !!(value.startDate || value.endDate || value.type),
    });
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setPayoutList([]);
    setLoaders({
      overall: true,
      pagination: false,
      refresh: false,
      searching: false,
    });
    getPayoutList(value);
  };

  const callBackAddPayout = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setPayoutList([]);
    setLoaders({
      overall: true,
      pagination: false,
      refresh: false,
      searching: false,
    });
    getPayoutList();
  };

  const handleOptionSelect = opt => {
    const {value} = opt;
    ref_options?.current?.closeModal();
    if (value == 'preview') {
      previewThePdf();
    } else if (value == 'download') {
      downloadThePdfConfimration();
    } else if (value == 'delete') {
      deletePayoutConfirmation();
    }
  };

  const previewThePdf = async payout => {
    try {
      setLoaders({
        overall: true,
        pagination: false,
        refresh: false,
        searching: false,
      });
      const resp = await CreatePdf(selectedPayout, true, true);
      if (resp?.html) {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: resp.html,
        });
      }
    } catch (error) {
      console.log(error, 'error in previewThePdf');
    }
    disableLoader();
  };

  const deletePayoutConfirmation = () => {
    ref_confirm?.current?.show({
      title: 'Delete Payout',
      desc: 'Are you sure you want to delete the payout?',
      onAgree: () => deletePayout(),
    });
  };

  const deletePayout = async () => {
    try {
      setLoaders({
        overall: true,
        pagination: false,
        refresh: false,
        searching: false,
      });
      const res = await DELETE_PAYOUT({navigation, id: selectedPayout._id});
      console.log(res);
      if (res.code == 200) {
        ammenList?.(selectedPayout._id);
      }
    } finally {
      disableLoader();
    }
  };

  const downloadThePdfConfimration = () => {
    console.log(ref_confirm?.current);
    ref_confirm?.current?.show({
      title: 'Download PDF',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: () => downloadThePdf(),
    });
  };
  const downloadThePdf = async () => {
    try {
      setLoaders({
        overall: true,
        pagination: false,
        refresh: false,
        searching: false,
      });
      const resp = await CreatePdf(selectedPayout, false, true);

      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    } finally {
      disableLoader();
    }
  };

  const disableLoader = () => {
    setLoaders({
      overall: false,
      pagination: false,
      refresh: false,
      searching: false,
    });
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({
      overall: false,
      pagination: false,
      refresh: true,
      searching: false,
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
        searching: false,
      });
      getPayoutList();
    }
  };

  const getPayoutList = async value => {
    console.log(filters);
    try {
      let start_date = undefined;
      let end_date = undefined;
      if (!!value?.startDate) {
        start_date = dayjs(value.startDate).format('YYYY-MM-DD');
        end_date = dayjs(value.endDate).format('YYYY-MM-DD');
      }

      const res = await PAYOUT_LIST({
        navigation,
        page: pagingRef.current.page,
        data: {
          start_date,
          end_date,
          search: searchText,
          driver_type:
            value?.type?.value == 'all' ? undefined : value?.type?.value,
        },
      });
      console.log(res, 'res________');
      if (res.code == 200) {
        setPayoutSumary(res?.payout_summary);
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
      } else {
        showErrorToast(res.message);
      }
    } catch (e) {
      console.log(e, 'Api err');
    } finally {
      disableLoader();
    }
  };

  const removeFilter = () => {
    setFilters({
      startDate: '',
      endDate: '',
      filterType: '',
      filterActive: false,
    });
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setPayoutList([]);
    setLoaders({
      overall: true,
      pagination: false,
      refresh: false,
      searching: false,
    });
    getPayoutList();
  };

  const callApi = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({
      searching: true,
      pagination: false,
      refresh: false,
      overall: false,
    });
    getPayoutList();
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    debounce(() => {
      callApi(true);
    }, 500);
  }, [searchText]);

  useEffect(() => {
    try {
      pagingRef.current.page = 0;
      pagingRef.current.canLoadMore = false;
      setPayoutList([]);
      setLoaders({
        overall: true,
        pagination: false,
        refresh: false,
        searching: false,
      });
      getPayoutList();
    } catch (err) {
      console.log(err, 'err___');
    }
  }, []);
  return (
    <RootView>
      <MyHeader
        title="Payouts"
        filterView={true}
        onFilterPress={() =>
          navigation.navigate(routes.jobFilter, {
            callBackFilter,
            filterData: filters,
            from: 'payout',
          })
        }
      />

      {filtersView()}
      {__header()}
      <Flex flex={1}>
        <FlatList
          data={payoutList}
          keyExtractor={item => item?._id}
          onEndReached={onEndReached}
          renderItem={__renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={!loaders?.overall && <EmptyView />}
          ListHeaderComponent={earningsView()}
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
            // callBack: ammenList,
            callBack: callBackAddPayout,
          })
        }
        icon={() => icons.plus(colors.white)}
        title={'Add Payout'}
      />
      <MyLoader enable={loaders.overall} />
      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />
      <ConfirmationModal ref={ref_confirm} />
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
    marginBottom: 10,
  },
  payout_view_wrapper: {
    borderRadius: 8,
    backgroundColor: colors.white,
    padding: 10,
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
    width: 55,
    height: 18,
    borderRadius: 50 / 2,
    backgroundColor: '#F3F4F6',
  },
  threeDots_wrapper: {
    width: 25,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    // borderWidth: 1,
  },
  earning_states_container: {
    backgroundColor: colors.white,
    // padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
