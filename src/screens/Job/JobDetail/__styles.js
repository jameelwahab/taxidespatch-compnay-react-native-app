import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

export const __styles = StyleSheet.create({
  addView: {
    backgroundColor: colors.secondary,
    borderRadius: 20,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 5,
  },

  taskView: {
    // backgroundColor: "#F3DD69",
    backgroundColor: colors.white,
    padding: 10,

    borderRadius: 10,

    // marginTop: 10,
    marginBottom: 10,
    marginTop: 5,
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginRight: 15,
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary
  },

  profile_container: {
    // backgroundColor: "#F3DD69",
    // marginHorizontal: 10,

    backgroundColor: colors.white,
    padding: 10,
    // marginHorizontal: 10,

    borderRadius: 10,
    // borderWidth:1,
    //  borderColor:colors.primary+"22",

    // marginTop: 15
    // marginTop: 5
  },
  btn_wrapper: {
    // borderBottomWidth: 1 / 2 ,
    // borderBottomColor: colors.secondary,
    // width: 25,
    // height: 25,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: colors.secondary + '22',
    // borderRadius: 25 / 2,
  },

  // payment buttons style
  row_container: {
    gap: 10,
  },
  bt_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: 30,
    backgroundColor: colors.green,
  },
  released_payout_container: {
    // paddingLeft: 3,
    // backgroundColor: colors.green,
    // borderRadius: 5,
    // marginHorizontal: 0,
  },
  released_payout_content: {
    // padding: 8,
    // backgroundColor: colors.lighGreen,
    // borderRadius: 4,
  },
});
