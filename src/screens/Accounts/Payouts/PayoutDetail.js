import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {bucketUrl, colors, icons} from '../../../utils';
import SeparatorView from '../../../components/SeparatorView';
import OptionModal from '../../../components/OptionModal';
import {receiptOptionList} from '../../../utils/constant';
import routes from '../../../navigations/routes';
import CreatePdf from '../../../functions/CreatePdf';
import {receiptHtml} from '../../../html/receipt';
import ConfirmationModal from '../../../components/ConfirmationModal';
import downloadFile from '../../../functions/downloadFile';
import MyLoader from '../../../components/MyLoader';
import ImageZoomer from '../../../components/ImageZoomer';
import {DELETE_PAYOUT, PAYOUT_DETAIL} from '../../../DAL/payouts';
import dayjs from 'dayjs';
import UserImage from '../../../components/UserImage';
import MyImage from '../../../components/MyImage';
import isArray from '../../../functions/isArray';
import FastImage from 'react-native-fast-image';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';

const PayoutDetail = ({navigation, route}) => {
  const {payoutId, paramsPayout, callBack} = route?.params;
  const companySettings = useSelector(selectCompanySettings);
  const ref_options = useRef();
  const ref_confirm = useRef();
  const [loader, setLoader] = useState(false);
  const [payout, setPayout] = useState(paramsPayout);
  const [imageZoomerVisible, setImageZoomerVisible] = useState(false);

  const payoutAmountView = () => {
    return (
      <Flex style={styles.driver_view_container} mt={20}>
        <Title color={colors.icons} fontSize={14}>
          {payout?.payout_id}
        </Title>
        <Flex alignItems="center" mt={15}>
          <Heading fontSize={35}>
            {`${companySettings.currency == '$' ? '$' : '£'}${payout?.amount}`}
            .00
          </Heading>
          <Title color={colors.icons} fontSize={14}>
            {dayjs(payout?.date).format('DD-MM-YYYY')}
          </Title>
        </Flex>
      </Flex>
    );
  };

  const driverView = () => {
    return (
      <Flex mt={20}>
        <Title>Driver Information</Title>
        <Flex style={styles.driver_view_container} mt={5}>
          <Row alignItems="center" style={[styles.row_gap]}>
            <Pressable>
              <UserImage
                image={payout?.driver_info?.image}
                name={payout?.driver_info?.first_name}
              />
            </Pressable>
            <Flex>
              <Regular fontFamily="B" color={colors.primary}>
                {payout?.driver_info?.first_name +
                  ' ' +
                  payout?.driver_info?.last_name}
              </Regular>
              <Row>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  Toyota 2026 Corolla{' '}
                </Description>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  (Saloon)
                </Description>
              </Row>
              <Flex
                style={styles.external_view_container}
                justifyContent="center"
                alignItems="center"
                mt={3}>
                <Regular
                  fontSize={10}
                  fontFamily="B"
                  color={colors.secondary}
                  style={{textTransform: 'capitalize'}}>
                  {payout?.driver_info?.driver_type}
                </Regular>
              </Flex>
            </Flex>
          </Row>
          {/* <SeparatorView mtb={10} />
          <Flex mt={5}>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={5}>
              <Regular fontFamily="S" color={colors.icons}>
                Total Earnings Amount
              </Regular>
              <Regular color={colors.green} fontFamily="B">
                £{payout?.driver_info?.total_earnings}.00
              </Regular>
            </Row>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={5}>
              <Regular fontFamily="S" color={colors.icons}>
                Remaining Amount
              </Regular>
              <Regular color={colors.yelow} fontFamily="B">
                £{payout?.driver_info?.remaining}.00
              </Regular>
            </Row>
            <Row justifyContent="space-between" alignItems="center">
              <Regular fontFamily="S" color={colors.icons}>
                Total Paid
              </Regular>
              <Regular color={colors.green} fontFamily="B">
                £{payout?.driver_info?.total_paid}.00
              </Regular>
            </Row>
          </Flex> */}
        </Flex>
      </Flex>
    );
  };

  const paymentMethodView = () => {
    return (
      <Flex mt={20}>
        <Title>Payment Method</Title>
        <Flex style={styles.driver_view_container} mt={5}>
          <Row style={styles.row_gap} alignItems="center">
            {payout?.payment_method == 'cash'
              ? icons.gbpCurrency(colors.green, 16)
              : paramsPayout?.payment_method == 'account'
              ? icons.accountDeposit(colors.secondary, 16)
              : icons.cheque(colors.yelow, 16)}
            <Regular
              fontFamily="B"
              color={
                paramsPayout?.payment_method == 'cash'
                  ? colors.green
                  : paramsPayout?.payment_method == 'account'
                  ? colors.secondary
                  : colors.yelow
              }>
              {paramsPayout?.payment_method == 'cash'
                ? 'Cash'
                : paramsPayout?.payment_method == 'account'
                ? 'Account'
                : 'Cheque'}
            </Regular>
          </Row>
        </Flex>
      </Flex>
    );
  };

  const noteView = () => {
    return (
      <Flex mt={20}>
        <Title>Note</Title>
        <Flex style={styles.driver_view_container} mt={5}>
          <Regular>{payout.note}</Regular>
        </Flex>
      </Flex>
    );
  };

  const receiptView = () => {
    return (
      <Flex mt={20}>
        <Title>Receipt</Title>
        <Flex mt={5} style={styles.driver_view_container}>
          <Pressable onPress={() => setImageZoomerVisible(true)}>
            <View style={styles.receipt_container}>
              <MyImage
                source={{uri: bucketUrl + payout.attachments[0]}}
                style={styles.receipt_img}
              />
            </View>
          </Pressable>
        </Flex>
      </Flex>
    );
  };

  const transactionDetrailView = () => {
    return (
      <Flex mt={20}>
        <Title>Transaction Details</Title>
        <Flex mt={5} style={styles.driver_view_container}>
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Transaction ID:
            </Regular>
            <Regular fontFamily="B">{payout?.payout_id}</Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {/* Date & Time: */}
              Payout Date
            </Regular>
            {/* <Regular fontFamily="B">
              {dayjs(payout?.createdAt).format('YYYY-MM-DD hh:mm A')}
            </Regular> */}
            <Regular fontFamily="B">
              {dayjs(payout?.date).format('DD-MM-YYYY')}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Amount
            </Regular>
            <Regular fontFamily="B">
              {`${companySettings.currency == '$' ? '$' : '£'}${
                payout?.amount
              }`}
              .00
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Payment Type
            </Regular>
            <Regular fontFamily="B">
              {paramsPayout?.payment_method == 'cash'
                ? 'Cash'
                : paramsPayout?.payment_method == 'account'
                ? 'Account'
                : 'Cheque'}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Status
            </Regular>
            <Flex
              style={styles.status_wrapper}
              justifyContent="center"
              alignItems="center">
              <Regular color={colors.green} fontFamily="B">
                Paid
              </Regular>
            </Flex>
          </Row>
        </Flex>
      </Flex>
    );
  };

  const previewThePdf = async payout => {
    try {
      setLoader(true);
      const resp = await CreatePdf(payout, true, true, companySettings);
      if (resp?.html) {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: resp.html,
        });
      }
    } catch (error) {
      console.log(error, 'error in previewThePdf');
    }
    setLoader(false);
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
      setLoader(true);
      const res = await DELETE_PAYOUT({navigation, id: payoutId});
      console.log(res);
      if (res.code == 200) {
        callBack?.(payoutId);
        navigation.goBack();
      }
    } finally {
      setLoader(false);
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
      setLoader(true);
      const resp = await CreatePdf(payout, false, true, companySettings);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    } finally {
      setLoader(false);
    }
  };

  const handleOptionSelect = opt => {
    const {value} = opt;
    console.log(value, 'value_____');
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'preview') {
        previewThePdf(payout);
      } else if (value == 'download') {
        downloadThePdfConfimration();
      } else if (value == 'delete') {
        deletePayoutConfirmation();
      }
    }, 500);
  };

  const getPayoutDetail = async () => {
    try {
      setLoader(true);
      const res = await PAYOUT_DETAIL({navigation, id: payoutId});
      if (res?.code == 200) {
        setPayout(res?.payout);
      }
    } finally {
      setLoader(false);
    }
  };
  useEffect(() => {
    getPayoutDetail();
  }, []);
  return (
    <RootView paddingHorizontal={0}>
      <MyHeader
        title="Payout"
        style={{paddingHorizontal: 10}}
        rightIcon={() => icons.threeDots(colors.white, 16)}
        rightIconOnPress={() =>
          ref_options?.current?.openModal(receiptOptionList)
        }
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}>
        <Flex flex={1}>
          {payoutAmountView()}
          {driverView()}
          {transactionDetrailView()}
          {/* {paymentMethodView()} */}
          {!!payout.note && noteView()}
          {isArray(payout?.attachments) && receiptView()}
        </Flex>
      </ScrollView>

      <ImageZoomer
        visible={imageZoomerVisible}
        url={payout?.attachments[0]}
        closeModal={() => setImageZoomerVisible(false)}
      />
      <MyLoader enable={loader} />
      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />
      <ConfirmationModal ref={ref_confirm} />
    </RootView>
  );
};

export default PayoutDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FA',
    paddingHorizontal: 10,
  },
  driver_view_container: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 10,
    elevation: 0.3,
  },
  driver_profile_img: {
    width: 60,
    height: 60,
    borderRadius: 60 / 2,
  },
  row_gap: {
    gap: 10,
  },
  external_view_container: {
    width: 50,
    height: 20,
    backgroundColor: colors.secondaryLight,
    borderRadius: 50 / 2,
  },
  receipt_container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  receipt_img: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  status_wrapper: {
    width: 40,
    height: 20,
    borderRadius: 8,
    backgroundColor: colors.lighGreen,
  },
});
