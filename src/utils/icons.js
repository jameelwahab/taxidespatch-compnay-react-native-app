import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { colors } from ".";
import Feather from "react-native-vector-icons/Feather"
import Ionicons from "react-native-vector-icons/Ionicons"
import Entypo from "react-native-vector-icons/Entypo"
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import AntDesign from "react-native-vector-icons/AntDesign"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import FontAwesome6 from "react-native-vector-icons/FontAwesome6"
import FontAwesome from "react-native-vector-icons/FontAwesome"
import { Image } from "react-native"


export const icons = {

	john: (color = undefined, size = 20) => <Image source={require("../assets/icons/johnsmith.jpg")} style={{ height: size, width: size, tintColor: color, borderRadius: 50 }} />,
	logo: (color = undefined, size = 20) => <Image source={require("../assets/images/car.png")} style={{ height: size, width: size, tintColor: color }} />,
	john: (color = undefined, size = 20) => <Image source={require("../assets/icons/johnsmith.jpg")} style={{ height: size, width: size, tintColor: color }} />,
	profile: (color = undefined, size = 20) => <Image source={require("../assets/temp/user.jpg")} style={{ height: size, width: size, tintColor: color }} />,


	lock: (color = colors.icon, size = 20) => <Feather name="lock" size={size} color={color} />,
	back: (color = colors.icon, size = 20) => <Ionicons name="arrow-back-outline" color={color} size={size} />,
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
	right: (color = colors.icon, size = 20) => <Feather name="chevron-right" size={size} color={color} />,
	right2: (color = colors.icon, size = 20) => <MaterialCommunityIcons name="arrow-right" size={size} color={color} />,
	check: (color = colors.icon, size = 20) => <FontAwesome6 name="check" size={size} color={color} />,
	shield: (color = colors.icon, size = 20) => <FontAwesome name="shield" color={color} size={size} />,
	car: (color = colors.icon, size = 20) => <FontAwesome name="car" color={color} size={size} />,

	job: (color = colors.icon, size = 20) => <FontAwesome6 name="route" size={size} color={color} />,


}
