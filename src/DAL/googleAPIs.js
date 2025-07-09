import invokeApi from '../functions/invokeApi';
import { googleApiKey } from '../utils';





  export const GET_LAT_LNG_FROM_PLACE_ID = ({placeId}) =>
    invokeApi({
      path: `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${googleApiKey}`,
      method: 'GET',
      withOutDomain: true,
    });
