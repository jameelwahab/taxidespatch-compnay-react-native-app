import {isValidPhoneNumber} from 'libphonenumber-js';
import contriesList from '../assets/data/countryList.json';
import {parsePhoneNumber} from 'libphonenumber-js/min';

const validatePhoneNumber = (phoneNumber, countryDialCode) => {
  console.log(phoneNumber, countryDialCode, 'checking phone number');
  let countryCode = contriesList.find(
    item => item?.dial_code == countryDialCode,
  )?.code;
  console.log(countryCode, 'countryCode');
  console.log(parsePhoneNumber('+447911343434', 'GB'));
  if (!countryCode) return false;
  console.log(countryDialCode + phoneNumber, countryCode, 'isValidPhoneNumber');
  return isValidPhoneNumber(countryDialCode + phoneNumber);
};

export default validatePhoneNumber;
