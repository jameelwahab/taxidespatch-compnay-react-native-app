import {Pressable, ScrollView, View} from 'react-native';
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
import {bucketUrl, colors, gaps, icons} from '../../../utils';
import SeparatorView from '../../../components/SeparatorView';
import OptionModal from '../../../components/OptionModal';
import {receiptOptionList} from '../../../utils/constant';
import routes from '../../../navigations/routes';
import CreatePdf from '../../../functions/CreatePdf';
import ConfirmationModal from '../../../components/ConfirmationModal';
import downloadFile from '../../../functions/downloadFile';
import MyLoader from '../../../components/MyLoader';
import ImageZoomer from '../../../components/ImageZoomer';
import {DELETE_PAYOUT, PAYOUT_DETAIL} from '../../../DAL/payouts';
import dayjs from 'dayjs';
import UserImage from '../../../components/UserImage';
import MyImage from '../../../components/MyImage';
import isArray from '../../../functions/isArray';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';
import {__globalStyle} from '../../../utils/globalStyles';
import {__payoutDetailStyle} from './__styles';
import strings from '../../../utils/strings';

const PayoutDetail = ({navigation, route}) => {
  const {payoutId, paramsPayout, callBack} = route?.params;
  console.log(paramsPayout, 'params payout');
  const companySettings = useSelector(selectCompanySettings);
  const ref_options = useRef();
  const ref_confirm = useRef();
  const [loader, setLoader] = useState(false);
  const [payout, setPayout] = useState(paramsPayout);
  const [imageZoomerVisible, setImageZoomerVisible] = useState(false);

  const payoutAmountView = () => {
    return (
      <Flex style={__globalStyle.shadow_card_container} mt={gaps.top}>
        <Title color={colors.icons} fontSize={14}>
          {payout?.payout_id}
        </Title>
        <Flex alignItems="center" mt={15}>
          <Heading fontSize={35}>
            {`${
              companySettings.currency == strings.USD
                ? strings.USD
                : strings.GBP
            }${payout?.amount}`}
            .00
          </Heading>
          <Title color={colors.icons} fontSize={14}>
            {dayjs(payout?.date).format(strings.DD_MM_YYYY)}
          </Title>
        </Flex>
      </Flex>
    );
  };

  const driverView = () => {
    return (
      <Flex mt={gaps.top}>
        <Title>{strings.driverInfo}</Title>
        <Flex style={__globalStyle.shadow_card_container} mt={5}>
          <Row alignItems="center" style={__globalStyle.gap}>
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
              {/* <Row>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  Toyota 2026 Corolla
                </Description>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  (Saloon)
                </Description>
              </Row> */}
              <Flex
                style={__payoutDetailStyle.external_view_container}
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
        <Flex style={__globalStyle.shadow_card_container} mt={5}>
          <Row style={__globalStyle.gap} alignItems="center">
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
      <Flex mt={gaps.top}>
        <Title>{strings.note}</Title>
        <Flex style={__globalStyle.shadow_card_container} mt={gaps.fromHeading}>
          <Regular>{payout.note}</Regular>
        </Flex>
      </Flex>
    );
  };

  const receiptView = () => {
    return (
      <Flex mt={gaps.top}>
        <Title>{strings.receipt}</Title>
        <Flex mt={gaps.fromHeading} style={__globalStyle.shadow_card_container}>
          <Pressable onPress={() => setImageZoomerVisible(true)}>
            <View style={__payoutDetailStyle.receipt_container}>
              <MyImage
                source={{uri: bucketUrl + payout.attachments[0]}}
                style={__payoutDetailStyle.receipt_img}
              />
            </View>
          </Pressable>
        </Flex>
      </Flex>
    );
  };

  const transactionDetrailView = () => {
    return (
      <Flex mt={gaps.top}>
        <Title>{strings.transactionDetails}</Title>
        <Flex mt={gaps.fromHeading} style={__globalStyle.shadow_card_container}>
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {strings.transactionID}
            </Regular>
            <Regular fontFamily="B">{payout?.payout_id}</Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {strings.payoutDate}
            </Regular>
            <Regular fontFamily="B">
              {dayjs(payout?.date).format(strings.DD_MM_YYYY)}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {strings.amount}
            </Regular>
            <Regular fontFamily="B">
              {`${
                companySettings.currency == strings.USD
                  ? strings.USD
                  : strings.GBP
              }${payout?.amount}`}
              .00
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {strings.paymentType}
            </Regular>
            <Regular fontFamily="B">
              {paramsPayout?.payment_method == 'cash'
                ? strings.cash
                : paramsPayout?.payment_method == 'account'
                ? strings.account
                : strings.cheque}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              {strings.status}
            </Regular>
            <Flex
              style={__payoutDetailStyle.status_wrapper}
              justifyContent="center"
              alignItems="center">
              <Regular color={colors.green} fontFamily="B">
                {strings.paid}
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
          title: strings.PDFPreview,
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
      title: strings.deletePayout,
      desc: strings.deletePayoutAlertMessage,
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
      title: strings.downloadPDF,
      desc: strings.downloadPDFAlertMessage,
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
        title={strings.payout}
        style={{paddingHorizontal: 10}}
        rightIcon={() => icons.threeDots(colors.white, 16)}
        rightIconOnPress={() =>
          ref_options?.current?.openModal(receiptOptionList)
        }
      />
      <ScrollView
        style={__globalStyle.scroll_view_container}
        contentContainerStyle={__globalStyle.scroll_view_contant_container}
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
