import {colors} from '.';
import {Image} from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';

export const icons = {
  johnSmith: (color = undefined, size = 20, radius = 30) => (
    <Image
      source={require('../assets/temp/user.jpg')}
      style={{
        height: size,
        width: size,
        tintColor: color,
        borderRadius: radius,
      }}
    />
  ),
  logo: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/car.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  profile: (size = 20) => (
    <Image
      source={require('../assets/temp/user.jpg')}
      style={{height: size, width: size}}
    />
  ),

  logout: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/logout.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  subscriptions: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/crown.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  history: (color = colors.icon, size = 20) => (
    <Image
      source={require('../assets/icons/list.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  setting: (color = colors.icon, size = 20) => (
    <Image
      source={require('../assets/icons/setting.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  notification: (color = colors.white, size = 20) => (
    <Image
      source={require('../assets/icons/notification.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  download: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/download.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  resetPassword: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/reset-password.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  // noShow: (color = undefined, size = 20) => (
  //   <Image
  //     source={require('../assets/icons/no-vision.png')}
  //     style={{width: size, height: size, tintColor: color}}
  //   />
  // ),

  payout: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/atm-machine.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  circleTick: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/check-mark.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  alertCircle: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/alert-sign.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  rejectedCircle: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/delete-button.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  gbpCurrency: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/moneygbp1.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  totalEarning: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/money-bag.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  remainingEarning: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/money-remaining.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  totalPaid: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/pay.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  accountDeposit: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/wallet.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  cheque: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/check.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  managePayout: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/return.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  managePayout1: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/payment.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  lock: (color = colors.icon, size = 20) => (
    <Feather name="lock" size={size} color={color} />
  ),
  lock2: (color = colors.icon, size = 20) => (
    <Entypo name="lock" size={size} color={color} />
  ),
  back: (color = colors.icon, size = 20) => (
    <Ionicons name="arrow-back-outline" color={color} size={size} />
  ),
  eyeOpen: (color = colors.icon, size = 20) => (
    <Feather name="eye" size={size} color={color} />
  ),
  eyeClose: (color = colors.icon, size = 20) => (
    <Feather name="eye-off" size={size} color={color} />
  ),
  bell: (color = colors.icon, size = 20) => (
    <Feather name="bell" size={size} color={color} />
  ),
  more: (color = colors.icon, size = 20) => (
    <Feather name="more-horizontal" size={size} color={color} />
  ),
  edit: (color = colors.icon, size = 20) => (
    <Feather name="edit" size={size} color={color} />
  ),
  person: (color = colors.icon, size = 20) => (
    <Ionicons name="person" size={size} color={color} />
  ),
  handBag: (color = colors.icon, size = 20) => (
    <Ionicons name="bag" size={size} color={color} />
  ),
  child: (color = colors.icon, size = 20) => (
    <MaterialCommunityIcons name="human-male-child" size={size} color={color} />
  ),
  menu: (color = colors.icon, size = 20) => (
    <Entypo name="menu" size={size} color={color} />
  ),
  message: (color = colors.icon, size = 20) => (
    <Entypo name="message" size={size} color={color} />
  ),
  plus: (color = colors.icon, size = 20) => (
    <MaterialIcons name="add" size={size} color={color} />
  ),
  addUser: (color = colors.icon, size = 20) => (
    <AntDesign name="adduser" size={size} color={color} />
  ),
  plusFill: (color = colors.icon, size = 20) => (
    <AntDesign name="pluscircle" size={size} color={color} />
  ),
  minuFill: (color = colors.icon, size = 20) => (
    <AntDesign name="minuscircle" size={size} color={color} />
  ),
  barGraph: (color = colors.icon, size = 20) => (
    <Entypo name="bar-graph" size={size} color={color} />
  ),
  right: (color = colors.icon, size = 20) => (
    <Feather name="chevron-right" size={size} color={color} />
  ),
  right2: (color = colors.icon, size = 20) => (
    <MaterialCommunityIcons name="arrow-right" size={size} color={color} />
  ),
  check: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="check" size={size} color={color} />
  ),
  shield: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="shield-halved" color={color} size={size} />
  ),
  whatsapp: (color = colors.icon, size = 20) => (
    <FontAwesome name="whatsapp" color={color} size={size} />
  ),
  car: (color = colors.icon, size = 20) => (
    <FontAwesome name="car" color={color} size={size} />
  ),

  job: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="route" size={size} color={color} />
  ),
  usd: (color = colors.icon, size = 20) => (
    <FontAwesome name="usd" size={size} color={color} />
  ),
  euro: (color = colors.icon, size = 20) => (
    <FontAwesome name="euro" size={size} color={color} />
  ),

  cross: (color = colors.icon, size = 20) => (
    <AntDesign name="close" size={size} color={color} />
  ),
  camera: (color = colors.icon, size = 20) => (
    <Fontisto name="camera" size={size} color={color} />
  ),
  gallery: (color = colors.icon, size = 20) => (
    <Feather name="phone" size={size} color={color} />
  ),
  images: (color = colors.icon, size = 20) => (
    <Ionicons name="images" size={size} color={color} />
  ),
  document: (color = colors.icon, size = 20) => (
    <Ionicons name="document" size={size} color={color} />
  ),
  trashFilled: (color = colors.icon, size = 20) => (
    <Ionicons name="trash" size={size} color={color} />
  ),
  down: (color = colors.icon, size = 20) => (
    <Feather name="arrow-down" size={size} color={color} />
  ),
  down2: (color = colors.icon, size = 20) => (
    <FontAwesome5 name="caret-down" size={size} color={color} />
  ),
  phone: (color = colors.icon, size = 20) => (
    <Feather name="phone" size={size} color={color} />
  ),
  point: (color = colors.icon, size = 20) => (
    <Feather name="map-pin" size={size} color={color} />
  ),
  phoneFilled: (color = colors.icon, size = 20) => (
    <FontAwesome name="phone" size={size} color={color} />
  ),
  clock: (color = colors.icon, size = 20) => {
    return <AntDesign name="clockcircle" color={color} size={size} />;
  },
  calendar: (color = colors.icons, size = 20) => (
    <Ionicons name="calendar-number" color={color} size={size} />
  ),
  location: (color = colors.icons, size = 20) => (
    <Ionicons name="location" color={color} size={size} />
  ),
  locationOutlined: (color = colors.icons, size = 20) => (
    <EvilIcons name="location" color={color} size={size} />
  ),
  home: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="house" color={color} size={size} />
  ),
  edit2: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/edit.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  doubleArrow: (color = colors.icons, size = 20) => (
    <Octicons name="arrow-both" color={color} size={size} />
  ),
  drag: (color = colors.icons, size = 20) => (
    <MaterialIcons name="drag-indicator" color={color} size={size} />
  ),
  pound: (color = colors.icons, size = 20) => (
    <FontAwesome5 name="pound-sign" color={color} size={size} />
  ),
  copy: (color = colors.icons, size = 20) => (
    <Ionicons name="copy" color={color} size={size} />
  ),
  edit2: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/edit.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  doubleArrow: (color = colors.icons, size = 20) => (
    <Octicons name="arrow-both" color={color} size={size} />
  ),
  drag: (color = colors.icons, size = 20) => (
    <MaterialIcons name="drag-indicator" color={color} size={size} />
  ),
  search: (color = colors.icons, size = 20) => (
    <Feather name="search" color={color} size={size} />
  ),
  card: (color = colors.icons, size = 20) => (
    <AntDesign name="creditcard" color={color} size={size} />
  ),
  checkfill: (color = colors.icons, size = 20) => (
    <AntDesign name="checkcircle" color={color} size={size} />
  ),
  done: (color = colors.icons, size = 20) => (
    <MaterialIcons name="done" color={color} size={size} />
  ),
  privacy: (color = colors.icons, size = 20) => (
    <MaterialIcons name="privacy-tip" color={color} size={size} />
  ),
  checkMark: (color = colors.icons, size = 20) => (
    <Ionicons name="checkmark-done" color={color} size={size} />
  ),
  message2: (color = colors.icons, size = 20) => (
    <SimpleLineIcons name="envelope" color={color} size={size} />
  ),
  threeDots: (color = colors.icons, size = 20) => (
    <Entypo name="dots-three-vertical" color={color} size={size} />
  ),
  upload: (color = colors.icons, size = 20) => (
    <Feather name="upload" color={color} size={size} />
  ),
  circle: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="radiobox-blank" color={color} size={size} />
  ),
  circleSelected: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="radiobox-marked" color={color} size={size} />
  ),
  babyseat: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/baby.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  wheelChair: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="wheelchair" color={color} size={size} />
  ),
  money: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="money-check" color={color} size={size} />
  ),
  luggage: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/luggage.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  travelBag: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/travel-bag.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  seat: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="car-seat" color={color} size={size} />
  ),
  category: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/vehicle-inspection.png')}
      style={{tintColor: color, width: size, height: size}}
    />
  ),
  loading: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="loading" color={color} size={size} />
  ),
  forwardArrow: (size = 20, color = colors.primary) => {
    return <Ionicons name="chevron-forward" color={color} size={size} />;
  },
  backwardArrow: (size = 20, color = colors.primary) => {
    return <Ionicons name="chevron-back" color={color} size={size} />;
  },
  cross: (color = colors.icon, size = 20) => {
    return <Ionicons name="close" color={color} size={size} />;
  },
  download: (color = colors.icon, size = 20) => {
    return <Feather name="download" color={color} size={size} />;
  },
  change: (color = colors.icon, size = 20) => {
    return <FontAwesome name="refresh" color={color} size={size} />;
  },
  info: (color = colors.icon, size = 20) => {
    return <Entypo name="info-with-circle" color={color} size={size} />;
  },
  currentLocation: (color = colors.icons, size = 20) => (
    <MaterialIcons name="my-location" color={color} size={size} />
  ),

  personWithChild: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/withChild.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  totalbags: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/suitcase.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  emptyBox: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/empty-box.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  pin: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/pin.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  filter: (color = colors.icons, size = 20) => (
    <Ionicons name="filter" color={color} size={size} />
  ),
  markAllAsRead: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/mark.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  clock_outlined: (color = colors.icon, size = 20) => {
    return <Feather name="clock" color={color} size={size} />;
  },
};
