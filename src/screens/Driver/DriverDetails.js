import dayjs from 'dayjs';
import {useEffect, useRef, useState} from 'react';
import {
  Alert,
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import avatar from '../../assets/icons/avatar.png';
import {IconButton} from '../../components/Buttons';
import ImageZoomer from '../../components/ImageZoomer';
import MyHeader from '../../components/MyHeader';
import MyImage from '../../components/MyImage';
import MyLoader from '../../components/MyLoader';
import RootView from '../../components/RootView';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import {DELETE_DRIVER, DRIVERS_DETAIL} from '../../DAL';
import isObject from '../../functions/isObject';
import {showSuccessToast} from '../../functions/showToast';
import routes from '../../navigations/routes';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {bucketUrl, colors, gaps, icons} from '../../utils';
import UserAvatar from '../../components/UserAvatar';
import {selectCompanySettings} from '../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';

const DriverDetails = ({navigation, route}) => {
  const ref_options = useRef();
  const companySettings = useSelector(selectCompanySettings);
  const {item, edit, driverId, callback} = route.params;
  const [selectedImg, setSelectedImg] = useState({
    isVisible: false,
    img: [],
    index: 0,
  });
  const [driver, setDriver] = useState(null);
  const [loader, setLoader] = useState(false);

  const afterEdit = (driverId, driver) => {
    getDriverDetails();
    callback?.(driverId, driver);
  };

  const onSelect = item => {
    const {value} = item;
    ref_options?.current?.closeModal();
    if (driver?.has_active_jobs) {
      return Alert.alert(
        'Alert',
        'Driver has an active job so you cannot delete the driver!',
        [{text: 'Ok'}],
      );
    }
    setTimeout(() => {
      if (value == 'delete') {
        Alert.alert('Delete', 'Are you sure you want to delete this driver?', [
          {text: 'No'},
          {text: 'Yes', onPress: () => deleteFromServer()},
        ]);
      }
    }, 200);

    setTimeout(() => {
      if (value == 'changepassword') {
        navigation.navigate(routes.driverChangePassword, {
          userId: driver?.user_id,
        });
      }
    }, 200);
    setTimeout(() => {
      if (value == 'payouts') {
        navigation.navigate(routes.driverPayouts, {
          userId: driver?.user_id,
        });
      }
    }, 200);
  };

  const deleteFromServer = async () => {
    setLoader(true);
    let resp = await DELETE_DRIVER({navigation, driverId});
    setLoader(false);
    if (resp.code == 200) {
      showSuccessToast(resp?.message);
      callback?.(driverId, null);
      navigation.goBack();
    }
  };

  const getDriverDetails = async () => {
    let resp = await DRIVERS_DETAIL({navigation, driverId});
    if (resp.code == 200) {
      setDriver(resp?.driver);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  useEffect(() => {
    setLoader(true);
    getDriverDetails();
  }, []);

  const earningView = (icon, value, title, bg) => {
    return (
      <Flex style={[__styles.earning_box_container, {backgroundColor: bg}]}>
        <View
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            opacity: 0.5,
          }}>
          <Flex>{icon}</Flex>
        </View>
        <Title style={{marginTop: 5}}>{`${
          companySettings.currency == '$' ? '$' : '£'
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
              'Total Earning',
              '#c8ffcf',
            )}
            <View style={{width: 10}} />
            {earningView(
              icons.totalPaid(colors.black, 20),
              driver?.total_paid,
              'Total Paid',
              colors.white,
            )}
            <View style={{width: 10}} />
            {earningView(
              icons.managePayout(colors.yelow, 20),
              driver?.remaining,
              'Remaining',
              colors.lightYellow,
            )}
          </Row>
          {/* <Flex mt={8} alignItems="flex-end">
            <TouchableOpacity
              onPress={() =>
                navigation.navigate(routes.driverPayouts, {
                  userId: driver?.user_id,
                })
              }
              style={{
                borderColor: colors.white,
                width: 85,
                height: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Row alignItems="center" style={{gap: 5}}>
                <Regular color={colors.white} underlined>
                  View Payouts
                </Regular>
              </Row>
            </TouchableOpacity>
          </Flex> */}
        </Flex>
      </View>
    );
  };

  const viewPayouts = () => {
    return (
      <Flex alignItems="flex-end">
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(routes.driverPayouts, {
              userId: driver?.user_id,
            })
          }
          style={__styles.view_payouts_btn_wrapper}>
          <Row alignItems="center" style={{gap: 5}}>
            <Description color={colors.white} underlined>
              View Payouts
            </Description>
          </Row>
        </TouchableOpacity>
      </Flex>
    );
  };

  const summaryView = () => {
    const __renderItem = ({item, index}) => {
      if (item?.type == 'imgs' || item?.type == 'img') {
        let images;
        if (item?.type == 'imgs') {
          images = item?.innerValueKey2
            ? driver[item?.valueKey][item?.innerValueKey][item?.innerValueKey2]
            : driver[item?.valueKey][item?.innerValueKey];
        } else {
          images = item?.valueKey.map(el => driver[el]);
        }
        return (
          <View style={{marginTop: 10}}>
            <Row style={{}}>
              {images.map(
                (el, index) =>
                  index < 4 && (
                    <TouchableOpacity
                      style={{marginRight: 10}}
                      key={index}
                      onPress={() =>
                        setSelectedImg({isVisible: true, img: images, index})
                      }>
                      <View
                        style={{
                          borderWidth: 0.2,
                          borderColor: colors.primary,
                          borderRadius: 5,
                          overflow: 'hidden',
                        }}>
                        {images.length > 4 && index == 3 && (
                          <View
                            style={{
                              zIndex: 1,
                              backgroundColor: colors.black + '50',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'absolute',
                              width: '100%',
                              height: '100%',
                            }}>
                            <Title color={colors.white} fontFamily="B">
                              {images.length - 4 + '+'}
                            </Title>
                          </View>
                        )}
                        {el !== null && (
                          <MyImage
                            source={{uri: bucketUrl + el}}
                            style={{width: 70, height: 70}}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                  ),
              )}
            </Row>
          </View>
        );
      } else {
        let value = item?.innerValueKey2
          ? driver[item?.valueKey][item?.innerValueKey][item?.innerValueKey2]
          : item?.innerValueKey
          ? driver[item?.valueKey][item?.innerValueKey]
          : driver[item?.valueKey];

        if (item?.innerValueKey == 'vehicle_category_info_name')
          value = driver?.vehicle_id?.vehicle_category_info?.name;
        return (
          <View>
            <Row alignItems="center" justifyContent="space-between">
              <Row alignItems="center">
                {item?.icon && (
                  <IconButton
                    disable
                    icon={() => item?.icon(colors.primary, 15)}
                    size={25}
                    color={colors.primary + '22'}
                  />
                )}
                <Description style={{marginLeft: 5}}>{item?.title}</Description>
              </Row>

              <Regular
                style={{
                  textTransform: item?.dontCapitalize
                    ? undefined
                    : 'capitalize',
                  width: '60%',
                }}
                fontFamily="B"
                align="right">
                {item?.type == 'password'
                  ? '*********'
                  : item?.type == 'date'
                  ? dayjs(value).format('DD-MM-YYYY')
                  : value}
              </Regular>
            </Row>
          </View>
        );
      }
    };

    return (
      <View style={{marginHorizontal: 10, marginTop: 20}}>
        <FlatList
          data={personalInfo}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black}>{'Personal Info'}</Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 0,
                      callback: afterEdit,
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        <FlatList
          data={credentials}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black}>{'Credentials Info'}</Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 1,
                      callback: afterEdit,
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        {/*========Earnings info=======*/}
        {/* <FlatList
          data={earnings}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black}>{'Earnings Info'}</Heading>
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        /> */}

        <FlatList
          data={licence}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black}>{'Licences Info'}</Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 2,
                      callback: afterEdit,
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        <FlatList
          data={carInfo}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black}>{'Vehicle Info'}</Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 3,
                      callback: afterEdit,
                      editType: 'carInfo',
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        <FlatList
          data={insuranceInfo}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black} fontSize={15}>
                {'Vehicle Insurance Info'}
              </Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 3,
                      callback: afterEdit,
                      editType: 'insuranceInfo',
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        <FlatList
          data={motInfo}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black} fontSize={15}>
                {'Vehicle MOT Info'}
              </Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 3,
                      callback: afterEdit,
                      editType: 'motInfo',
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />

        <FlatList
          data={taxiLicence}
          style={{marginBottom: 15}}
          ListHeaderComponent={
            <Row
              marginBottom={10}
              alignItems="center"
              justifyContent="space-between">
              <Heading color={colors.black} fontSize={15}>
                {'Taxi licence Info'}
              </Heading>
              {edit != false && (
                <TouchableOpacity
                  style={{padding: 5}}
                  onPress={() =>
                    navigation.navigate(routes.addEditDriver, {
                      item: driver,
                      index: 3,
                      callback: afterEdit,
                      editType: 'liceneceInfo',
                    })
                  }>
                  {icons.edit2(undefined, 13)}
                </TouchableOpacity>
              )}
            </Row>
          }
          ItemSeparatorComponent={<View style={{height: 10}} />}
          KeyExtractor={(_, index) => index.toString()}
          renderItem={__renderItem}
        />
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
        {isObject(driver) && (
          <FlatList
            data={[0]}
            contentContainerStyle={{paddingBottom: 50}}
            showsVerticalScrollIndicator={false}
            bounces={false}
            renderItem={() => (
              <>
                {profileView()}
                {/* {viewPayouts()} */}
                {summaryView()}
              </>
            )}
          />
        )}

        <MyLoader enable={loader} />
      </Flex>
      <OptionModal onSelect={onSelect} ref={ref_options} />

      <ImageZoomer
        visible={selectedImg.isVisible}
        list={selectedImg.img}
        index={selectedImg.index}
        closeModal={() => setSelectedImg({isVisible: false, img: [], index: 0})}
      />
    </RootView>
  );
};

export default DriverDetails;

const personalInfo = [
  {
    title: 'Address',
    valueKey: 'address',
    icon: icons.point,
  },
  {
    title: 'Date of birth',
    valueKey: 'date_of_birth',
    icon: icons.calendar,
    type: 'date',
  },
  {
    title: 'Gender',
    valueKey: 'gender',
    icon: icons.person,
  },
];

const credentials = [
  {
    title: 'Email',
    valueKey: 'email',
    icon: icons.message2,
    dontCapitalize: true,
  },
  // {
  //   title: 'Password',
  //   valueKey: 'password',
  //   icon: icons.lock,
  //   type: 'password',
  // },
];

const earnings = [
  {
    title: 'Total earning',
    valueKey: 'total_earnings',
    icon: icons.totalEarning,
  },
  {
    title: 'Total paid',
    valueKey: 'total_paid',
    icon: icons.totalPaid,
  },
  {
    title: 'Remaining',
    valueKey: 'remaining',
    icon: icons.remainingEarning,
  },
];

const licence = [
  {
    title: 'Number',
    key: 'licenceID',
    valueKey: 'licence_no',
    icon: icons.card,
  },
  {
    title: 'Expiry Date',
    key: 'licenceExpiry',
    valueKey: 'licence_expiry_date',
    type: 'date',
    icon: icons.calendar,
  },
  {
    type: 'img',
    valueKey: ['licence_front_image', 'licence_back_image'],
  },
];

const carInfo = [
  {
    title: 'Vehicle Brand',
    key: 'vehicle_id.make',
    valueKey: 'vehicle_id',
    innerValueKey: 'make',
    icon: icons.car,
  },
  {
    title: 'Model Name',
    key: 'variant',
    valueKey: 'vehicle_id',
    innerValueKey: 'variant',
    icon: icons.car,
  },
  {
    title: 'Model Year',
    key: 'vehicle_id.model',
    valueKey: 'vehicle_id',
    innerValueKey: 'model',
    icon: icons.calendar,
  },
  {
    title: 'Registration Number',
    key: 'vehicle_id.plate_number',
    valueKey: 'vehicle_id',
    innerValueKey: 'plate_number',
    icon: icons.car,
  },
  {
    title: 'No. of Seats',
    key: 'vehicle_id.number_of_seats',
    valueKey: 'vehicle_id',
    innerValueKey: 'number_of_seats',
    icon: icons.seat,
  },
  {
    title: 'Vehicle Category',
    key: 'vehicle_id.vehicle_category_info',
    valueKey: 'vehicle_id',
    innerValueKey: 'vehicle_category_info_name',
    icon: icons.category,
  },
  {
    type: 'imgs',
    valueKey: 'vehicle_id',
    innerValueKey: 'images',
  },
];

const insuranceInfo = [
  {
    title: 'Insurance ID',
    key: 'insuranceID',
    valueKey: 'vehicle_id',
    innerValueKey: 'insurance_info',
    innerValueKey2: 'insurance_id',
    icon: icons.card,
  },
  {
    title: 'Expiry Date',
    valueKey: 'vehicle_id',
    innerValueKey: 'insurance_info',
    innerValueKey2: 'insurance_expiry_date',
    type: 'date',
    icon: icons.calendar,
  },
  {
    type: 'imgs',
    valueKey: 'vehicle_id',
    innerValueKey: 'insurance_info',
    innerValueKey2: 'insurance_documents',
  },
];

const motInfo = [
  {
    title: 'MOT ID',
    key: 'motID',
    valueKey: 'vehicle_id',
    innerValueKey: 'mot_info',
    innerValueKey2: 'mot_id',
    icon: icons.card,
  },
  {
    title: 'Expiry Date',
    key: 'motExpiry',
    valueKey: 'vehicle_id',
    innerValueKey: 'mot_info',
    innerValueKey2: 'mot_expiry_date',
    icon: icons.calendar,
    type: 'date',
  },
  {
    type: 'imgs',
    valueKey: 'vehicle_id',
    innerValueKey: 'mot_info',
    innerValueKey2: 'mot_documents',
  },
];

const taxiLicence = [
  {
    title: 'Licence ID',
    key: 'taxiID',
    valueKey: 'vehicle_id',
    innerValueKey: 'taxi_licence_info',
    innerValueKey2: 'licence_id',
    icon: icons.card,
  },
  {
    title: 'Expiry Date',
    key: 'taxiExpiry',
    valueKey: 'vehicle_id',
    innerValueKey: 'taxi_licence_info',
    innerValueKey2: 'licence_expiry_date',
    icon: icons.calendar,
    type: 'date',
  },
  {
    type: 'imgs',
    valueKey: 'vehicle_id',
    innerValueKey: 'taxi_licence_info',
    innerValueKey2: 'licence_documents',
  },
];

const optionList = () => [
  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
  },
  {
    title: 'Change Password',
    icon: () => icons.resetPassword(colors.icon),
    value: 'changepassword',
  },
  // {
  //   title: 'Payouts',
  //   icon: () => icons.payout(colors.icon),
  //   value: 'payouts',
  // },
];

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
});
