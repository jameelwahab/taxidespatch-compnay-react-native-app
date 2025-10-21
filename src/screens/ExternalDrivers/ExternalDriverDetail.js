import {View, Linking, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import React, {useRef, useState} from 'react';
import MyHeader from '../../components/MyHeader';
import {Flex, Row} from '../../UIComponents/FlexViews';
import RootView from '../../components/RootView';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import MyImage from '../../components/MyImage';
import UserAvatar from '../../components/UserAvatar';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import {IconButton} from '../../components/Buttons';
import {bucketUrl, colors, gaps, icons} from '../../utils';
import OptionModal from '../../components/OptionModal';
import {DELETE_DRIVER} from '../../DAL';
import routes from '../../navigations/routes';
import MyLoader from '../../components/MyLoader';
import {showSuccessToast} from '../../functions/showToast';
import {useSelector} from 'react-redux';
import {selectCompanySettings} from '../../redux/reducers/companySettingsSlice';
import strings from '../../utils/strings';

const ExternalDriverDetail = ({navigation, route}) => {
  const ref_options = useRef();
  const callback = route?.params?.callback;
  const {driver: nDriver} = route?.params;
  const companySettings = useSelector(selectCompanySettings);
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
            strings.alert,
            strings.DriverhasanActiveJobAlertMessage,
            [{text: strings.ok}],
          );
        }

        Alert.alert(strings.delete, strings.deleteDriverAlertMessage, [
          {text: strings.no},
          {text: strings.yes, onPress: () => deleteFromServer()},
        ]);
      } else if (value == 'edit') {
        navigation.navigate(routes.addExternalDriver, {
          driver: driver?._id,
          callback: afterEdit,
          item: driver,
        });
      } else if (value == 'payouts') {
        navigation.navigate(routes.driverPayouts, {
          userId: driver?._id,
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
  const viewPayouts = () => {
    return (
      <Flex alignItems="flex-end">
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(routes.driverPayouts, {
              userId: driver?._id,
            })
          }
          style={__styles.view_payouts_btn_wrapper}>
          <Row alignItems="center">
            <Description color={colors.white} underlined>
              {strings.viewPayouts}
            </Description>
          </Row>
        </TouchableOpacity>
      </Flex>
    );
  };

  const earningView = (icon, value, title, bg) => {
    return (
      <Flex style={[__styles.earning_box_container, {backgroundColor: bg}]}>
        <View style={__styles.earning_box_icon_wrapper}>
          <Flex>{icon}</Flex>
        </View>
        <Title style={{marginTop: 5}}>{`${
          companySettings.currency == strings.USD ? strings.USD : strings.GBP
        }${value}`}</Title>
        <Description fontFamily="B">{title}</Description>
      </Flex>
    );
  };

  const profileView = () => {
    return (
      <View style={[__styles.profile_container, {}]}>
        <Flex style={__styles.profile_content} ph={10}>
          <Row alignItems="center">
            <Flex>
              {!!driver?.image ? (
                <Pressable
                  onPress={() => {
                    setSelectedImg({img: [driver?.image], isVisible: true});
                  }}>
                  <MyImage
                    source={{uri: bucketUrl + driver?.image}}
                    style={{width: 50, height: 50}}
                    imageStyle={{borderRadius: 50}}
                  />
                </Pressable>
              ) : (
                <UserAvatar
                  first_name={driver.first_name}
                  last_name={driver.last_name}
                  width={50}
                  height={50}
                  size={22}
                />
              )}
            </Flex>
            <Flex ml={10}>
              <Title fontFamily="B" color={colors.white}>
                {driver?.first_name + ' ' + driver?.last_name}
              </Title>
              <Description color={colors.white}>
                {driver?.contact_number}
              </Description>
            </Flex>

            <Flex flex={1} alignItems="flex-end">
              <Row>
                <IconButton
                  handlePress={() => {
                    Linking.openURL(`sms:${driver?.contact_number}`);
                  }}
                  icon={() => icons.message2(colors.white, 15)}
                  color={colors.secondary}
                  style={{
                    marginRight: 10,
                  }}
                  size={30}
                />
                <IconButton
                  handlePress={() => {
                    Linking.openURL(`tel:${driver?.contact_number}`);
                  }}
                  icon={() => icons.phone(colors.white, 15)}
                  color={colors.secondary}
                  style={{
                    marginRight: 10,
                  }}
                  size={30}
                />
                <IconButton
                  handlePress={() =>
                    Linking.openURL(
                      `whatsapp://send?phone=${driver?.contact_number}`,
                    )
                  }
                  icon={() => icons.whatsapp(colors.white, 15)}
                  color={colors.secondary}
                  size={30}
                />
              </Row>
            </Flex>
          </Row>

          {viewPayouts()}

          {/*======Earning view======*/}
          <Row
            alignItems="center"
            justifyContent="space-between"
            marginTop={gaps.top}>
            {earningView(
              icons.totalEarning(colors.green, 20),
              driver?.total_earnings,
              strings.totalEarnings,
              '#c8ffcf',
            )}
            <View style={{width: 10}} />
            {earningView(
              icons.totalPaid(colors.black, 20),
              driver?.total_paid,
              strings.totalPaid,
              colors.white,
            )}
            <View style={{width: 10}} />
            {earningView(
              icons.managePayout(colors.yelow, 20),
              driver?.remaining,
              strings.remaining,
              colors.lightYellow,
            )}
          </Row>
        </Flex>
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
            <Heading color={colors.black}>{strings.otherInfo}</Heading>
          </Flex>
          {driverStatView({
            icon: icons.car,
            title: strings.carsRegistrationNumber,
            value: driver?.vehicle_id?.plate_number,
          })}
          {driverStatView({
            icon: icons.point,
            title: strings.address,
            value: driver?.address,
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
    marginTop: '-10',
  },
  profile_content: {
    paddingVertical: 15,
  },
  box_container: {
    paddingHorizontal: 7,
    paddingVertical: 10,
    borderRadius: 5,
    backgroundColor: colors.lightBG,
    marginTop: 5,
  },
  earning_box_container: {
    borderRadius: 15,
    padding: 10,
    flex: 1,
  },
  view_payouts_btn_wrapper: {
    width: 85,
    height: 20,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  earning_box_icon_wrapper: {
    position: 'absolute',
    top: 8,
    right: 8,
    opacity: 0.5,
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
  // {
  //   title: 'Payouts',
  //   icon: () => icons.payout(colors.icon),
  //   value: 'payouts',
  // },
];
