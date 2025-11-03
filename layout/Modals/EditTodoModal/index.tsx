import StyledButton from "@/components/StyledButton"
import StyledModal from "@/components/StyledModal"
import StyledText from "@/components/StyledText"
import StyledTextInput from "@/components/StyledTextInput"
import { Todo } from "@/types/todo"
import React, { useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"

type EditTodoModalProps = {
  isOpen: boolean
  onClose: () => void
  onUpdate: (title: string) => void
  title: Todo["title"]
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({
  isOpen,
  onClose,
  onUpdate,
  title,
}) => {
  const [updatedTitle, setUpdatedTitle] = useState(title)
  const [inputError, setInputError] = useState(false)

  const onPressConcel = () => {
    onClose()
    if (title !== updatedTitle) {
      setUpdatedTitle(title)
    }
  }

  const onPressSave = () => {
    if (!updatedTitle) {
      setInputError(true)
      return
    }
    onUpdate(updatedTitle)
    onClose()
  }

  useEffect(() => {
    if (updatedTitle && inputError) {
      setInputError(false)
    }
  }, [updatedTitle])

  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContiner}>
        <StyledText>Edit Todo</StyledText>
        <View style={styles.inputContainer}>
          <StyledTextInput
            value={updatedTitle}
            onChangeText={setUpdatedTitle}
            isError={inputError}
            placeholder="Edit Todo..."
          />
        </View>
        <View style={styles.buttonsContainer}>
          <StyledButton label="Отменить" onPress={onPressConcel} />
          <StyledButton
            label="Изменить"
            onPress={onPressSave}
            disabled={inputError}
            variant="success"
          />
        </View>
      </View>
    </StyledModal>
  )
}

const styles = StyleSheet.create({
  modalContentContiner: {
    gap: 20,
  },
  inputContainer: {
    minHeight: 60,
  },
  buttonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 5,
  },
})

export default EditTodoModal
