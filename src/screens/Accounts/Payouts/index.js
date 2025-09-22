import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {IconButton, IconsBtnWithTitle} from '../../../components/Buttons';
import {colors, icons} from '../../../utils';

import routes from '../../../navigations/routes';
import {Description, Regular, Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import SeparatorView from '../../../components/SeparatorView';

const Payouts = ({navigation}) => {
  const payoutView = () => {
    return (
      <>
        <Flex style={styles.payout_view_wrapper} mt={20}>
          <Row style={styles.row_gap} alignItems="center">
            <Image
              source={require('../../../assets/images/car.png')}
              style={styles.img}
            />
            <Flex>
              <Description fontFamily="B" mb={3}>
                Wahab Jameel
              </Description>
              {/* <Description fontSize={10}>£ 29</Description> */}
              <Description fontSize={10}>June 1, 2024</Description>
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
                  {icons.gbpCurrency(colors.secondary, 22)}
                  <Title>£ 299</Title>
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
        </Flex>

        <Flex style={styles.payout_view_wrapper} mt={10}>
          <Row style={styles.row_gap} alignItems="center">
            <Image
              source={require('../../../assets/icons/avatar.png')}
              style={styles.img}
            />
            <Flex>
              <Description fontFamily="B" mb={3}>
                Haider Ali
              </Description>
              {/* <Description fontSize={10}>£ 29</Description> */}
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
        </Flex>
      </>
    );
  };

  return (
    <RootView>
      <MyHeader title="Payouts" />
      <Flex flex={1}>{payoutView()}</Flex>

      <IconsBtnWithTitle
        handlePress={() => navigation.navigate(routes.addPayOut)}
        icon={() => icons.plus(colors.white)}
        title={'Add Payout'}
      />
    </RootView>
  );
};

export default Payouts;

const styles = StyleSheet.create({
  img: {
    width: 30,
    height: 30,
    // borderRadius: 30 / 2,
  },
  payout_view_wrapper: {
    borderRadius: 8,
    padding: 10,
    backgroundColor: colors.white,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
  },
  row_gap: {
    gap: 12,
  },
  paid_btn_wrapper: {
    width: 40,
    borderRadius: 40 / 2,
    backgroundColor: colors.lighGreen,
  },
});
