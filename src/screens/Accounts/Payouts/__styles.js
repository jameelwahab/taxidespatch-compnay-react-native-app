import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

// screen ==> payout list
export const __payoutListStyle = StyleSheet.create({
  earning_states_container: {
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: 10,
  },
  earning_states_icons: {
    width: 25,
    height: 25,
    position: 'absolute',
    resizeMode: 'contain',
    opacity: 0.1,
    right: 10,
    top: 5,
  },
  flatList_container: {
    paddingBottom: 10,
  },
  payout_view_wrapper: {
    borderRadius: 8,
    backgroundColor: colors.white,
    padding: 10,
  },
  row_gap: {
    gap: 10,
  },
  external_view_conatiner: {
    width: 55,
    height: 18,
    borderRadius: 50 / 2,
    backgroundColor: '#F3F4F6',
  },
});

// screen ==> add payout
export const __addPayoutStyle = StyleSheet.create({
  driver_row_container: {
    borderRadius: 8,
    backgroundColor: colors.inputView,
    paddingVertical: 8,
    gap: 10,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
  },

  driver_earning_content: {
    borderRadius: 8,
    borderColor: colors.inputBorder,
    marginTop: 5,
  },
});

// screen ==> payout detail
export const __payoutDetailStyle = StyleSheet.create({
  external_view_container: {
    width: 50,
    height: 20,
    backgroundColor: colors.secondaryLight,
    borderRadius: 50 / 2,
  },
  receipt_container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  receipt_img: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  status_wrapper: {
    width: 40,
    height: 20,
    borderRadius: 8,
    backgroundColor: colors.lighGreen,
  },
});
