import {View, Text, Linking, StyleSheet, Alert} from 'react-native';
import React, {useRef, useState} from 'react';
import MyHeader from '../../components/MyHeader';
import {Flex, Row} from '../../UIComponents/FlexViews';
import RootView from '../../components/RootView';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import MyImage from '../../components/MyImage';
import UserAvatar from '../../components/UserAvatar';
import {Description, Heading, Regular} from '../../components/Typography';
import {IconButton} from '../../components/Buttons';
import {bucketUrl, colors, icons} from '../../utils';
import OptionModal from '../../components/OptionModal';
import {DELETE_DRIVER} from '../../DAL';
import routes from '../../navigations/routes';
import MyLoader from '../../components/MyLoader';
import {showSuccessToast} from '../../functions/showToast';

const ExternalDriverDetail = ({navigation, route}) => {
  const ref_options = useRef();
  const callback = route?.params?.callback;
  const {driver: nDriver} = route?.params;
  const [driver, setDriver] = useState(nDriver);
  const [loader, setLoader] = useState(false);
  console.log(driver);

  const afterEdit = (driverId, driver) => {
    setDriver(driver);
    callback?.(driverId, driver);
  };

  const deleteFromServer = async () => {
    setLoader(true);
    let resp = await DELETE_DRIVER({
      navigation,
      driverId: driver?._id,
    });
    setLoader(false);
    if (resp.code == 200) {
      showSuccessToast(resp?.message);
      callback?.(driver?._id, null);
      navigation.goBack();
    }
  };

  const onSelect = item => {
    const {value} = item;
    ref_options?.current?.closeModal();

    setTimeout(() => {
      if (value == 'delete') {
        if (driver?.has_active_jobs) {
          return Alert.alert(
            'Alert',
            'Driver has an active job so you cannot delete the driver!',
            [{text: 'Ok'}],
          );
        }

        Alert.alert('Delete', 'Are you sure you want to delete this driver?', [
          {text: 'No'},
          {text: 'Yes', onPress: () => deleteFromServer()},
        ]);
      } else if (value == 'edit') {
        navigation.navigate(routes.addExternalDriver, {
          driver: driver?._id,
          callback: afterEdit,
          item: driver,
        });
      }
    }, 200);
  };

  const driverStatView = ({icon, title, value, capitalize = false}) => {
    return (
      <Row
        paddingHorizontal={10}
        marginTop={10}
        alignItems="center"
        justifyContent="space-between">
        <Row alignItems="center">
          {icon && (
            <IconButton
              disable
              icon={() => icon(colors.primary, 15)}
              size={25}
              color={colors.primary + '22'}
            />
          )}
          <Description style={{marginLeft: 5}}>{title}</Description>
        </Row>

        <Regular
          style={{
            textTransform: !capitalize ? undefined : 'capitalize',
            // width: '60%',
          }}
          fontFamily="B"
          align="right">
          {value}
        </Regular>
      </Row>
    );
  };

  const profileView = () => {
    return (
      <View style={[__styles.profile_container, {}]}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginVertical: 20,
          }}>
          <View style={{}}>
            {!!driver?.image ? (
              <MyImage
                source={{uri: bucketUrl + driver?.image}}
                style={{width: 70, height: 70}}
                imageStyle={{borderRadius: 50}}
              />
            ) : (
              <UserAvatar
                first_name={driver.first_name}
                last_name={driver.last_name}
                width={70}
                height={70}
                size={22}
              />
            )}
          </View>

          <View style={{alignItems: 'center', marginTop: 10}}>
            <Heading color={colors.white} fontFamily="B">
              {driver?.first_name + ' ' + driver?.last_name}
            </Heading>
            <Regular color={colors.white}>{driver?.contact_number}</Regular>
          </View>

          <View style={{marginTop: 15, marginBottom: 10}}>
            <Row>
              <IconButton
                handlePress={() => {
                  Linking.openURL(`sms:${driver?.contact_number}`);
                }}
                icon={() => icons.message2(colors.white)}
                color={colors.primary}
                style={{
                  borderColor: colors.white,
                  borderWidth: 1,
                  marginRight: 15,
                }}
                size={40}
              />
              <IconButton
                handlePress={() => {
                  Linking.openURL(`tel:${driver?.contact_number}`);
                }}
                icon={() => icons.phone(colors.white)}
                color={colors.primary + '00'}
                style={{
                  borderColor: colors.white,
                  borderWidth: 1,
                  marginRight: 15,
                }}
                size={40}
              />
              <IconButton
                handlePress={() =>
                  Linking.openURL(
                    `whatsapp://send?phone=${driver?.contact_number}`,
                  )
                }
                icon={() => icons.whatsapp(colors.white)}
                color={colors.primary + '00'}
                style={{
                  borderColor: colors.white,
                  borderWidth: 1,
                  marginRight: 15,
                }}
                size={40}
              />
            </Row>
          </View>
        </View>
      </View>
    );
  };

  return (
    <RootView paddingHorizontal={0}>
      <Flex ph={10}>
        <MyHeader
          rightIcon={() => icons.threeDots(colors.white, 13)}
          rightIconOnPress={() => ref_options?.current?.openModal(optionList)}
        />
      </Flex>
      <Flex flex={1}>
        <MyKeyboardAvoidingView>
          {profileView()}
          <Flex ph={10} mt={10}>
            <Heading color={colors.black}>{'Other Info'}</Heading>
          </Flex>
          {driverStatView({
            icon: icons.car,
            title: "Car's Registration Number",
            value: driver?.vehicle_id?.plate_number,
          })}
          {driverStatView({
            icon: icons.point,
            title: 'Address',
            value: driver?.address,
          })}

          <Flex ph={10} mt={10}>
            <Heading color={colors.black}>{'Earnings Info'}</Heading>
          </Flex>
          {driverStatView({
            icon: icons.totalEarning,
            title: 'Total earning',
            value: driver?.total_earnings,
          })}
          {driverStatView({
            icon: icons.totalPaid,
            title: 'Total paid',
            value: driver?.total_paid,
          })}
          {driverStatView({
            icon: icons.remainingEarning,
            title: 'Remaining',
            value: driver?.remaining,
          })}
        </MyKeyboardAvoidingView>
      </Flex>
      <MyLoader enable={loader} />
      <OptionModal onSelect={onSelect} ref={ref_options} />
    </RootView>
  );
};

export default ExternalDriverDetail;

const __styles = StyleSheet.create({
  profile_container: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  box_container: {
    paddingHorizontal: 7,
    paddingVertical: 10,
    borderRadius: 5,
    backgroundColor: colors.lightBG,
    marginTop: 5,
  },
});

const optionList = () => [
  {
    title: 'Edit',
    icon: () => icons.edit(colors.icon),
    value: 'edit',
  },
  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
  },
];
