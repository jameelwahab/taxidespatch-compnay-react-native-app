import {StyleSheet} from 'react-native';
import {colors} from '../utils';

export const __jobViewStyles = StyleSheet.create({
  released_payout_container: {
    backgroundColor: colors.lighGreen,
    // padding: 5,
    borderRadius: 8,
    paddingVertical: 8,
  },
  pending_payout_view_container: {
    // padding: 5,
    borderRadius: 8,
    backgroundColor: colors.lightYellow,
    // marginHorizontal: 15,
    paddingVertical: 8,
  },
});
