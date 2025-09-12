import {isValidPhoneNumber} from 'libphonenumber-js';
import contriesList from '../assets/data/countryList.json';
import {parsePhoneNumber} from 'libphonenumber-js/min';

const validatePhoneNumber = (phoneNumber, countryDialCode) => {
  let countryCode = contriesList.find(
    item => item?.dial_code == countryDialCode,
  )?.code;
  if (!countryCode) return false;
  return isValidPhoneNumber(countryDialCode + phoneNumber);
};

export default validatePhoneNumber;
