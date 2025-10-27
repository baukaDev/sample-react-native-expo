import { COLORS } from "@/constants/ui"
import Header from "@/layout/Header"
import TodoCreator from "@/layout/TodoCreator"
import TodoList from "@/layout/TodoList"
import { Todo } from "@/types/todo"
import { useState } from "react"
import { StatusBar, StyleSheet, View } from "react-native"

const defoultTodos: Todo[] = [
  {
    id: 1,
    title: "Buy Milk",
    isComplated: false,
  },
  {
    id: 2,
    title: "Driving Car",
    isComplated: false,
  },
  {
    id: 3,
    title: "Buy Banana",
    isComplated: false,
  },
]

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>(defoultTodos)

  const completedTodos = todos.filter((todo) => todo.isComplated)

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Header
        totalTodos={todos.length}
        completedTodos={completedTodos.length}
      />
      <TodoCreator onAddTodo={() => {}} />
      <TodoList todos={todos} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
})
