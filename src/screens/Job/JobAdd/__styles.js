import { StyleSheet } from "react-native";
import { colors } from "../../../utils";

export const __styles = StyleSheet.create({

  locationRootView: {
    padding: 10,
    backgroundColor: colors.primaryLight,
    borderRadius: 10
  },

  addView: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: "dashed",
    borderRadius: 10,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 20
  },
  leftBox: {
    // borderRightWidth: 2,
    // borderColor: "#EEEEEE",
    marginRight: 10,
    paddingTop: 1,
  },

  rightBox: {
    // paddingTop: 15,
    marginLeft: 10
  },
  taskView: {
    // backgroundColor: "#F3DD69",
    marginHorizontal: 10,
    padding: 10,

    borderRadius: 10,
    borderWidth: 0.2,
    borderColor: colors.primary + "99",
    // shadowColor: "#000",
    // backgroundColor: colors.white,
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowOpacity: 0.22,
    // shadowRadius: 2.22,
    // // marginHorizontal: 2,

    // elevation: 3,

    marginBottom: 10
  }
})