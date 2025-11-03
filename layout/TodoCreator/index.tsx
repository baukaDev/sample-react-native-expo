import StyledButton from "@/components/StyledButton"
import StyledTextInput from "@/components/StyledTextInput"
import { Todo } from "@/types/todo"
import React, { useEffect, useState } from "react"
import { Alert, Keyboard, StyleSheet, Vibration, View } from "react-native"

type TodoCreatorProps = {
  onAddTodo: (title: Todo["title"]) => void
}

const TodoCreator: React.FC<TodoCreatorProps> = ({ onAddTodo }) => {
  const [text, setText] = useState("")
  const [inputError, setInputError] = useState(false)

  console.log(text)

  const onPressAdd = () => {
    const cleanedText = text.trim()
    if (cleanedText === "") {
      setInputError(true)
      Alert.alert(
        "Ошибка",
        "Поле не может быть пустым или содержать только пробелы."
      )
      setText("")
      Vibration.vibrate(50)
      return
    }

    Keyboard.dismiss()
    Vibration.vibrate(50)
    onAddTodo(cleanedText)
    setText("")
  }

  useEffect(() => {
    if (inputError && text) {
      setInputError(false)
    }
  }, [text])

  return (
    <View style={style.container}>
      <StyledTextInput
        placeholder="Add a task..."
        value={text}
        onChangeText={setText}
        isError={inputError}
      />
      <StyledButton
        label="+"
        onPress={onPressAdd}
        disabled={inputError}
        size="large"
      />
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
