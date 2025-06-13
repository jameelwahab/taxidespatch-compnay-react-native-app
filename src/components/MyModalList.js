import { forwardRef, useImperativeHandle, useState } from "react";
import { SafeAreaView, TouchableHighlight, View } from "react-native"
import Modal from "react-native-modal";
import { Regular, Title } from "./Typography";
import { colors, icons } from "../utils";
import { Row } from "../UIComponents/FlexViews";
import { IconButton } from "./Buttons";
import { FlatList } from "react-native-gesture-handler";

const MyModalList = forwardRef(({ list = [], title, onSelected }, ref) => {
	const [isVisible, setIsVisible] = useState(false)

	useImperativeHandle(ref, () => {
		return {
			openModal
		}
	}, [])


	const openModal = () => {
		setIsVisible(true)
	}

	const closeModal = () => setIsVisible(false)

	return (
		<Modal
			isVisible={isVisible}
			onBackdropPress={closeModal}
			onBackButtonPress={closeModal}
			useNativeDriverForBackdrop={true}
			animationIn='slideInUp'
			animationOut='slideOutDown'
			animationInTiming={300}
			animationOutTiming={300}
			style={{ margin: 0 }}
		>
			<View style={{ backgroundColor: colors.white, marginTop: 'auto', padding: 15 }}>
				<SafeAreaView>
					<Row alignItems="center" justifyContent="space-between">
						<Title>{title || "Watashi wa"}</Title>
						<IconButton color={colors.primary + '22'} icon={() => icons.cross(colors.primary, 17)} handlePress={closeModal} />
					</Row>

					<FlatList
						data={list}
						style={{ marginHorizontal: -15 }}
						KeyExtector={(_, index) => index.toString()}
						renderItem={({ item }) =>
							<TouchableHighlight
								onPress={() => {
									onSelected(item)
									closeModal()
								}}
								style={{ padding: 15 }}
								underlayColor={colors.lightBG}
							>
								<Regular fontFamily="S">{item}</Regular>
							</TouchableHighlight>
						}
					/>

				</SafeAreaView>
			</View>
		</Modal>
	)

})

export default MyModalList
