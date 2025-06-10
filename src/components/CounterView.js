import { View, Pressable } from 'react-native'
import React, { useState } from 'react'
import { Row } from '../UIComponents/FlexViews'
import { colors, icons } from '../utils'
import { Regular } from './Typography'

const CounterView = ({ label = "", val = 2, onValChange }) => {
	const [value, setValue] = useState(val)
	return (
		<View>
			<Row alignItems="center" justifyContent="space-between">
				<Regular fontFamily={"r"}>{label}</Regular>
				<Row alignItems="center">
					<Pressable
						onPress={() => value > 0 && setValue(value - 1)}
					>
						{icons.minuFill(colors.primary, 22)}
					</Pressable>
					<Regular style={{ marginHorizontal: 10 }}>{value}</Regular>
					<Pressable
						onPress={() => value < 4 && setValue(value + 1)}
					>
						{icons.plusFill(colors.primary, 22)}
					</Pressable>
				</Row>
			</Row>
		</View>
	)
}

export default CounterView
