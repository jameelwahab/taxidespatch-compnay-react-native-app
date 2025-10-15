import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

export const __styles = StyleSheet.create({
  taskView: {
    backgroundColor: colors.lightBG,
    marginHorizontal: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    borderRadius: 10,
    marginBottom: 10,
    marginTop: 5,
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginLeft: 15,
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary
  },
  profile_container: {
    // backgroundColor: "#F3DD69",
    // marginHorizontal: 10,

    backgroundColor: colors.primaryLight,
    padding: 10,
    // marginHorizontal: 10,

    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    marginTop: 10,
    // marginTop: 15
    // marginTop: 5
  },
  tabs_container: {
    maxHeight: 50,
    overflow: 'hidden',
    backgroundColor: colors.white,
    marginHorizontal: 10,
    borderRadius: 5,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    marginTop: 10,
  },
  tab_wrapper: {
    height: 35,
    borderRadius: 8,
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
