import { View, Text } from 'react-native'
import React from 'react'
import { parsePhoneNumber } from 'libphonenumber-js/min'
import countriesList from '../assets/data/countryList.json'

const getPhoneNumberAnditsCounrtyCode = (value) => {
  console.log(value, "value")
  try {


    let phone = value
    if (!phone.includes("+")) {
      phone = "+" + phone
    }
    let parsed = parsePhoneNumber(phone);
    let country = countriesList.find(country => country.dial_code == "+" + parsed?.countryCallingCode)
    console.log(country, parsed?.nationalNumber)
    return {
      phone: parsed?.nationalNumber,
      country: country
    }
  } catch (error) {
    console.log(error, "error")
  }
}

export default getPhoneNumberAnditsCounrtyCode