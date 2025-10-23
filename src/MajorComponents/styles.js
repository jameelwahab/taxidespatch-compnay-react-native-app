import {StyleSheet} from 'react-native';
import {colors} from '../utils';

export const __jobViewStyles = StyleSheet.create({
  released_payout_container: {
    // backgroundColor: colors.lighGreen,
    // borderRadius: 8,
    // paddingVertical: 8,
    // paddingLeft: 3,
    // backgroundColor: colors.green,
    borderRadius: 5,
    marginHorizontal: 0,
  },
  released_payout_content: {
    padding: 8,
    // backgroundColor: colors.lighGreen,
    borderRadius: 4,
  },
  pending_payout_view_container: {
    paddingLeft: 3,
    backgroundColor: colors.yelow,
    borderRadius: 5,
  },
  pending_payout_view_content: {
    padding: 10,
    backgroundColor: '#fff3cd',
    borderRadius: 5,
  },
});
