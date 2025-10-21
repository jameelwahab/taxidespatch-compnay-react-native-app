import {View, TouchableOpacity, Alert, Pressable} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../../components/RootView';
import {colors, icons} from '../../../utils';
import {Heading, Regular} from '../../../components/Typography';
import {Row} from '../../../UIComponents/FlexViews';
import routes from '../../../navigations/routes';
import MyHeader from '../../../components/MyHeader';
import {LOGOUT} from '../../../DAL';
import {storage} from '../../../functions/mmkv';
import UserImage from '../../../components/UserImage';
import {useSelector} from 'react-redux';
import {selectUser} from '../../../redux/reducers/userSlice';
import {selectSettings} from '../../../redux/reducers/settingSlice';
import ImageZoomer from '../../../components/ImageZoomer';
import ConfirmationModal from '../../../components/ConfirmationModal';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import strings from '../../../utils/strings';

const Accounts = ({navigation}) => {
  const {user} = useSelector(selectUser);
  const {privacyURL, termsURL} = useSelector(selectSettings);
  const [imageZoomerVisible, setImageZoomerVisible] = useState(false);
  const ref_confirm = React.useRef();
  const headerView = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 15,
          zIndex: 1,
        }}>
        <Pressable
          disabled={!user?.logo}
          onPress={() => setImageZoomerVisible(true)}>
          <UserImage
            image={user?.logo}
            size={80}
            name={user?.name}
            borderWidth={0}
          />
        </Pressable>
        <Heading style={{marginTop: 5}}>{user.name}</Heading>
        <Regular>{user.email}</Regular>
      </View>
    );
  };

  const options = [
    {
      title: strings.editProfile,
      icon: icons.person,
      action: () => navigation.navigate(routes.editProfile),
    },

    {
      title: strings.changePassword,
      icon: icons.lock2,
      action: () => navigation.navigate(routes.changePassword),
    },
    {
      title: strings.jobsHistory,
      icon: icons.history,
      action: () => navigation.navigate(routes.jobHistory),
    },
    {
      title: strings.companySettings,
      icon: icons.setting,
      action: () => navigation.navigate(routes.companySetting),
    },
    {
      title: strings.payouts,
      icon: icons.payout,
      action: () => navigation.navigate(routes.payouts),
    },
    {
      title: strings.termOfUse,
      icon: icons.shield,
      action: () =>
        navigation.navigate(routes.webView, {
          url: termsURL,
          title: strings.termOfUse,
        }),
    },
    {
      title: strings.privacyPolicy,
      icon: icons.privacy,
      action: () =>
        navigation.navigate(routes.webView, {
          url: privacyURL,
          title: strings.privacyPolicy,
        }),
    },
    {
      title: strings.logout,
      icon: icons.logout,
      action: () => {
        logoutAlert();
        // LOGOUT();
        // storage.delete('token');
        // storage.delete('user');
        // navigation.reset({
        //   index: 0,
        //   routes: [{name: routes.login}],
        // });
      },
    },
  ];

  const optionsView = () => {
    return (
      <View
        style={{
          marginTop: 40,
          marginHorizontal: 5,
          paddingHorizontal: 10,
          backgroundColor: colors.white,
          borderRadius: 10,
          paddingVertical: 5,
        }}>
        {options.map((el, index) => {
          return (
            <TouchableOpacity
              onPress={el.action}
              style={[
                {
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                },
              ]}
              key={index}>
              <Row alignItems="center" justifyContent={'space-between'}>
                <Row alignItems="center">
                  {el.icon(
                    index != options.length - 1
                      ? colors.primary
                      : colors.danger,
                  )}
                  <Regular
                    fontFamily="B"
                    color={
                      index != options.length - 1 ? undefined : colors.danger
                    }
                    style={{marginLeft: !el.isSepical ? 10 : 0}}>
                    {el.title}
                  </Regular>
                </Row>
                {icons.right(
                  index != options.length - 1 ? colors.icon : colors.danger,
                )}
              </Row>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  const logoutAlert = () => {
    ref_confirm?.current?.show({
      title: strings.logoutAlert,
      desc: strings.logoutAlertDescription,
      onAgree: logOut,
    });
  };

  const logOut = () => {
    LOGOUT();
    storage.delete('token');
    storage.delete('user');
    navigation.reset({
      index: 0,
      routes: [{name: routes.login}],
    });
  };

  return (
    <RootView isInBottomTab>
      <View style={{marginHorizontal: -10}}>
        <MyHeader
          title={strings.profile}
          hideBackButton
          notificationView={true}
          rightIconOnPress={() => navigation.navigate(routes.notification)}
          redDot={user.unread_count > 0}
        />
      </View>
      {headerView()}
      {optionsView()}
      <ImageZoomer
        visible={imageZoomerVisible}
        url={user?.logo}
        closeModal={() => setImageZoomerVisible(false)}
      />
      <ConfirmationModal ref={ref_confirm} />
    </RootView>
  );
};

export default Accounts;
