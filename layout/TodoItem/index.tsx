import StyledButton from "@/components/StyledButton"
import StyledCheckbox from "@/components/StyledCheckbox"
import StyledText from "@/components/StyledText"
import { COLORS } from "@/constants/ui"
import { Todo } from "@/types/todo"
import React, { useState } from "react"
import { StyleSheet, Vibration, View } from "react-native"
import DeleteModal from "../Modals/DeleteTodoModal"
import EditTodoModal from "../Modals/EditTodoModal"

type TodoItemProps = Todo & {
  onCheck: (id: Todo["id"]) => void
  onDelete: (id: Todo["id"]) => void
  onUpdateTitle: (id: Todo["id"], title: Todo["title"]) => void
}

const TodoItem: React.FC<TodoItemProps> = ({
  id,
  title,
  isComplated,
  onCheck,
  onDelete,
  onUpdateTitle,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const onPressDelete = () => {
    setIsDeleteModalOpen(true)
  }

  const onPressCheck = () => {
    onCheck(id)
  }

  const onConfirmDelete = () => {
    onDelete(id)
    Vibration.vibrate(50)
  }

  return (
    <View style={styles.container}>
      <View style={styles.checkTitleContainer}>
        <StyledCheckbox checked={isComplated} onCheck={onPressCheck} />
        <StyledText
          style={[isComplated ? styles.checkedStyle : null]}
          variant="subTitle"
        >
          {title}
        </StyledText>
      </View>
      <View style={styles.controlsContainer}>
        <StyledButton
          icon="pencil"
          size="small"
          onPress={() => setIsEditModalOpen(true)}
        />
        <EditTodoModal
          title={title}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onUpdate={(title) => onUpdateTitle(id, title)}
        />
        <StyledButton
          icon="trash"
          size="small"
          variant="delete"
          onPress={onPressDelete}
        />
        <DeleteModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onDelete={onConfirmDelete}
          title={title}
        />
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
    width: "auto",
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

  checkedStyle: {
    textDecorationLine: "line-through",
    color: COLORS.PRIMARY_BORDER,
  },
})

export default TodoItem
