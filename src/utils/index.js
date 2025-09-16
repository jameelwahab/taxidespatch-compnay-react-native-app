export { colors } from './colors.js';
export { fonts } from './fonts.js';
export { icons } from './icons.js';
export { statusColors, optionList } from './constant.js';
export { gaps } from "./gaps";

export const defaultLocation = {
  latitude: 55.3781, // center of UK
  longitude: -3.436,
  latitudeDelta: 10.5,
  longitudeDelta: 10,
};

// export const googleApiKey = "AIzaSyBBlK5WpQDj0nIiXkkDsOoKP3sshlGUfiw"
//  export const googleApiKey = 'AIzaSyCtUHsoi68e2BxUaObGg7fcNAX5IuRHR4E'  // ios key
//  export const googleApiKey = 'AIzaSyCJG3tp-0y5oyqQfbarGQlW1GCVW6nM3Sw' // android key
export const googleApiKey = Platform.select({
  ios: 'AIzaSyCtUHsoi68e2BxUaObGg7fcNAX5IuRHR4E', // ios key
  android: 'AIzaSyCJG3tp-0y5oyqQfbarGQlW1GCVW6nM3Sw', // android key
});

// export const domain = "http://192.168.1.234:4001/"
export const API_SECRET_KEY = '3ZGErMDCyxTOZYFr56HGD';
// export const API_SECRET_KEY ='AIzaSyCJG3tp-0y5oyqQfbarGQlW1GCVW6nM3Sw'
export const domain = 'https://apicabbee.metadevzone.com/';
export const bucketUrl = 'https://cabbee.lon1.digitaloceanspaces.com/';
// export const socketUrl = "http://192.168.1.234:4001/"
export const socketUrl = 'https://apicabbee.metadevzone.com';

export const publish_key =
  'pk_test_51PFqj206MAIOMsZ4BBYucql9i8WQS9b02WmGsxM1TOZCSbPBzLgMhcfMfF3Pksv3MXW2eLHmqZxOfxDgfdSOWbKx00ExqcuvCp';
