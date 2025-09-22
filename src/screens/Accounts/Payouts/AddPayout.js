import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {IconsBtnWithTitle, MyButton} from '../../../components/Buttons';
import routes from '../../../navigations/routes';
import {colors, icons} from '../../../utils';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import MyInputs from '../../../components/MyInputs';
import ImageUploader from '../../../components/ImageUploader';
import UserImage from '../../../components/UserImage';
import {Description, Regular, Title} from '../../../components/Typography';
import isObject from '../../../functions/isObject';

const AddPayout = ({navigation}) => {
  const [driver, setDriver] = useState({});

  const callBack = driv => {
    console.log(driv, 'driver______');
    setDriver(driv);
  };

  const driverView = () => {
    return (
      <Flex mt={10}>
        <Title fontSize={13}>Selected Driver</Title>
        <Row
          alignItems="center"
          marginTop={5}
          paddingHorizontal={10}
          style={styles.driver_row_container}>
          <UserImage image={driver?.image} name={driver?.first_name} />
          <Flex>
            <Regular fontFamily="B" color={colors.primary}>
              {driver?.first_name + driver?.last_name}
            </Regular>
            {driver?.driver_type == 'internal' && (
              <Description
                fontSize={
                  10
                }>{`${driver?.vehicle_id?.make} ${driver?.vehicle_id?.variant} ${driver?.vehicle_id?.model} (${driver?.vehicle_id?.vehicle_category_info?.name})`}</Description>
            )}

            {driver?.driver_type == 'external' && (
              <Flex>
                <Row style={styles.row_gap}>
                  <Description fontFamily="S">{`${driver?.vehicle_id?.plate_number}`}</Description>
                  <Description
                    fontSize={10}>{`(${driver?.address})`}</Description>
                </Row>
                <Description fontSize={10}>
                  {driver?.contact_number}
                </Description>
              </Flex>
            )}
          </Flex>
        </Row>
      </Flex>
    );
  };

  return (
    <RootView>
      <MyHeader title="Add Payout" />
      <MyKeyboardAvoidingView>
        {/* {isObject(driver) && driverView()} */}
        <Flex mt={10}>
          <Title fontSize={13} style={{marginBottom: '-5'}}>
            Select Driver
          </Title>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() =>
              navigation.navigate(routes.selectDriver, {
                vehicalCatId: '',
                callBack,
                from: 'payout',
              })
            }>
            <MyInputs
              placeholder="Select driver"
              enabled={false}
              rightIcon={() => icons.right(colors.icons, 16)}
              value={
                driver
                  ? `${driver.first_name || ''} ${
                      driver.last_name || ''
                    }`.trim()
                  : ''
              }
            />
          </TouchableOpacity>
        </Flex>
        <MyInputs
          label="Amount to Pay"
          placeholder="Enter amount to pay driver"
          isNumber={true}
        />
        <MyInputs label="Payment Method" placeholder="Enter payment method" />

        <ImageUploader multiple label="Upload Images" />
        <Flex mt={10}>
          <MyButton title="Add Payout" />
        </Flex>
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default AddPayout;

const styles = StyleSheet.create({
  driver_row_container: {
    borderRadius: 8,
    backgroundColor: colors.white,
    paddingVertical: 8,
    gap: 10,
  },
  row_gap: {
    gap: 3,
  },
});
