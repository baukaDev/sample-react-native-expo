import { COLORS } from "@/constants/ui"
import React from "react"
import { StyleProp, StyleSheet, Text, TextProps, TextStyle } from "react-native"

type StyledTextProps = TextProps & {
  style?: StyleProp<TextStyle>
}

const StyledText: React.FC<StyledTextProps> = ({ style, ...props }) => {
  return <Text style={[styles.base, style]} {...props} />
}

const styles = StyleSheet.create({
  base: {
    color: COLORS.PRIMARY_TEXT,
  },
})

export default StyledText
