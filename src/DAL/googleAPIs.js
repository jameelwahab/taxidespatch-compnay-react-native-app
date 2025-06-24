import invokeApi from '../functions/invokeApi';
import {googleApiKey} from '../utils/constant';

export const GET_AUTOCOMPLETE_PLACES = ({searchText}) =>
  invokeApi({
    path: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${searchText}&key=${googleApiKey}`,
    method: 'GET',
    withOutDomain: true,
  });

export const GET_ADDRESS_DETAILS_FROM_LAT_LNG = ({lat, lng}) =>
  invokeApi({
    path: `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleApiKey}`,
    method: 'GET',
    withOutDomain: true,
  });

  export const GET_LAT_LNG_FROM_PLACE_ID = ({placeId}) =>
    invokeApi({
      path: `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${googleApiKey}`,
      method: 'GET',
      withOutDomain: true,
    });
