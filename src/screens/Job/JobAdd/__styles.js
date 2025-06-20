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
    backgroundColor: colors.white,
		padding: 10,
		borderRadius: 10,
		marginBottom: 10,
		marginTop: 5,
    borderWidth:0.2,
    borderColor:colors.primary+"99",


  }
})