import { colors } from ".";
import Feather from "react-native-vector-icons/Feather"
import Ionicons from "react-native-vector-icons/Ionicons"
import Entypo from "react-native-vector-icons/Entypo"
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import AntDesign from "react-native-vector-icons/AntDesign"


export const icons = {
	lock: (color = colors.icon, size = 20) => <Feather name="lock" size={size} color={color} />,
	eyeOpen: (color = colors.icon, size = 20) => <Feather name="eye" size={size} color={color} />,
	eyeClose: (color = colors.icon, size = 20) => <Feather name="eye-off" size={size} color={color} />,
	bell: (color = colors.icon, size = 20) => <Feather name="bell" size={size} color={color} />,
	more: (color = colors.icon, size = 20) => <Feather name="more-horizontal" size={size} color={color} />,
	person: (color = colors.icon, size = 20) => <Ionicons name="person" size={size} color={color} />,
	menu: (color = colors.icon, size = 20) => <Entypo name="menu" size={size} color={color} />,
	message: (color = colors.icon, size = 20) => <Entypo name="message" size={size} color={color} />,
	plus: (color = colors.icon, size = 20) => <MaterialIcons name="add" size={size} color={color} />,
	addUser: (color = colors.icon, size = 20) => <AntDesign name="adduser" size={size} color={color} />,
	barGraph: (color = colors.icon, size = 20) => <Entypo name="bar-graph" size={size} color={color} />,


}
