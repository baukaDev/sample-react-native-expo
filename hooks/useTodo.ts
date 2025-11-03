import { Todo } from "@/types/todo"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"

const STORAGE_KEY = "@my_app_key"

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

const useTodo = () => {
  const [todos, setTodos] = useState<Todo[]>(defoultTodos)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const saveTodosData = await AsyncStorage.getItem(STORAGE_KEY)
        if (saveTodosData !== null) {
          setTodos(JSON.parse(saveTodosData))
        }
      } catch (error) {
        console.error("Error loading todos:", error)
      } finally {
        setIsLoaded(true)
      }
    }
    loadTodos()
  }, [])

  useEffect(() => {
    if (isLoaded) {
      const saveTodos = async () => {
        try {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
        } catch (error) {
          console.log("Error saving todos: ", error)
        }
      }
      saveTodos()
    }
  }, [todos, isLoaded])

  const onAddTodo = (title: Todo["title"]) => {
    setTodos([...todos, { id: Number(new Date()), title, isComplated: false }])
  }

  const onDeleteTodo = (id: Todo["id"]) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const onCheckTodo = (id: Todo["id"]) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isComplated: !todo.isComplated } : todo
      )
    )
  }

  const onUpdateTodoTitle = (id: Todo["id"], title: Todo["title"]) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)))
  }

  const completedTodos = todos.filter((todo) => todo.isComplated)

  return {
    onAddTodo,
    onDeleteTodo,
    onCheckTodo,
    onUpdateTodoTitle,
    todos,
    completedTodos,
  }
}

export default useTodo
