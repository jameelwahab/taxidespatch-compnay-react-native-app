import {StyleSheet} from 'react-native';
import {colors} from '../../utils';

export const __notificationListStyle = StyleSheet.create({
  notification_card_container: {
    padding: 10,
  },

  active_dot: {
    width: 7,
    height: 7,
    borderRadius: 20,
    backgroundColor: colors.secondary,
  },
  // hiddent btn style
  hidden_item_container: {
    height: '100%',
  },
  hiddenBtnWrapper: {
    width: 90,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
