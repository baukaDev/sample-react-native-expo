import StyledButton from "@/components/StyledButton"
import StyledCheckbox from "@/components/StyledCheckbox"
import StyledText from "@/components/StyledText"
import { COLORS } from "@/constants/ui"
import React from "react"
import { StyleSheet, View } from "react-native"

type TodoItemProps = {
  title: string
  isComplated: boolean
}

const TodoItem: React.FC<TodoItemProps> = ({ title, isComplated }) => {
  return (
    <View style={styles.container}>
      <View style={styles.checkTitleContainer}>
        <StyledCheckbox checked={isComplated} onCheck={() => {}} />
        <StyledText
          style={[
            { textDecorationLine: isComplated ? "line-through" : "none" },
          ]}
        >
          {title}
        </StyledText>
      </View>
      <View style={styles.controlsContainer}>
        <StyledButton icon="pencil" size="small" />
        <StyledButton icon="trash" size="small" variant="delete" />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    marginVertical: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },

  checkTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  controlsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
})

export default TodoItem
