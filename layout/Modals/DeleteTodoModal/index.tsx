import StyledButton from "@/components/StyledButton"
import StyledModal from "@/components/StyledModal"
import StyledText from "@/components/StyledText"
import { Todo } from "@/types/todo"
import React from "react"
import { StyleSheet, View } from "react-native"

type DeleteModalProps = {
  isOpen: boolean
  onClose: () => void
  onDelete?: () => void
  title: Todo["title"]
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  onClose,
  onDelete,
  title,
}) => {
  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContiner}>
        <StyledText variant="heading">Delete Todo</StyledText>
        <StyledText variant="subTitle">
          Вы уверенны что хотите удалить: {title}?
        </StyledText>
      </View>
      <View style={styles.buttonsContainer}>
        <StyledButton label="Отменить" onPress={onClose} />
        <StyledButton label="Удалить" onPress={onDelete} variant="delete" />
      </View>
    </StyledModal>
  )
}

const styles = StyleSheet.create({
  modalContentContiner: {
    gap: 20,
  },

  buttonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 5,
    marginTop: 20,
  },
})

export default DeleteModal
