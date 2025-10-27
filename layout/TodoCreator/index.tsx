import StyledButton from "@/components/StyledButton"
import StyledTextInput from "@/components/StyledTextInput"
import { Todo } from "@/types/todo"
import React from "react"
import { StyleSheet, View } from "react-native"

type TodoCreatorProps = {
  onAddTodo: (title: Todo["title"]) => void
}

const TodoCreator: React.FC<TodoCreatorProps> = ({ onAddTodo }) => {
  return (
    <View style={style.container}>
      <StyledTextInput placeholder="Add a task..." />
      <StyledButton label="+" onPress={() => {}} />
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginVertical: 20,
    paddingHorizontal: 15,
  },
})

export default TodoCreator
