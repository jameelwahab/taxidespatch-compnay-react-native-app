import {StyleSheet} from 'react-native';
import {colors} from './colors';

export const __globalStyle = StyleSheet.create({
  parent_card_container: {
    padding: 10,
  },
  scroll_view_container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  scroll_view_contant_container: {
    paddingBottom: 20,
  },
  shadow_card_container: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 10,
    elevation: 0.3,
  },
  gap_primary: {
    gap: 3,
  },
  gap_secondary: {
    gap: 5,
  },
  gap: {
    gap: 10,
  },
});
