import { COLORS } from "@/constants/ui"
import { Ionicons } from "@expo/vector-icons"
import React from "react"
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native"
import StyledText from "./StyledText"

type StyledButtonProps = TouchableOpacityProps & {
  label?: string
  icon?: React.ComponentProps<typeof Ionicons>["name"]
  size?: "default" | "small" | "large"
  variant?: "primary" | "delete" | "success"
}

const StyledButton: React.FC<StyledButtonProps> = ({
  label,
  icon,
  size = "default",
  variant = "primary",
  disabled,
  ...props
}) => {
  const textVariant = (() => {
    if (size == "large") return "heading"
    return "small"
  })()

  return (
    <TouchableOpacity
      {...props}
      disabled={disabled}
      style={[
        disabled ? styles.disabled : null,
        styles.base,
        size === "small" ? styles.small : null,
        size === "large" ? styles.large : null,
        variant === "delete" ? styles.delete : null,
        variant === "success" ? styles.successButton : null,
      ]}
    >
      {label && <StyledText variant={textVariant}>{label}</StyledText>}
      {icon && <Ionicons name={icon} size={14} color={COLORS.PRIMARY_TEXT} />}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  // sizes
  small: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },

  large: {
    paddingHorizontal: 30,
    // paddingVertical: 20,
  },

  //variants

  delete: {
    backgroundColor: COLORS.PRIMARY_RED,
  },

  successButton: {
    backgroundColor: COLORS.SUCCESS,
  },

  disabled: {
    opacity: 0.5,
  },
})

export default StyledButton
