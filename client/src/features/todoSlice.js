import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  todos: []
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // ----------------- ADD TODO -----------------
    addTodo: (state, action) => {
      const newTodo = {
        id: nanoid(),
        text: action.payload.text,
        completed: action.payload.completed || false,
      }
      state.todos.push(newTodo)
      console.log('Added Todo:', newTodo)
    },

    // ----------------- UPDATE TODO -----------------
    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const todo = state.todos.find(t => t.id === id)
      if (todo) todo.text = text
    },

    // ----------------- DELETE TODO -----------------
    deleteTodo: (state, action) => {
      const id = action.payload
      state.todos = state.todos.filter(t => t.id !== id)
    },

    // ----------------- TOGGLE COMPLETE -----------------
    toggleTodo: (state, action) => {
      const id = action.payload
      const todo = state.todos.find(t => t.id === id)
      if (todo) todo.completed = !todo.completed
    },
  }
})

export default todoSlice.reducer

export const { addTodo, updateTodo, deleteTodo, toggleTodo } = todoSlice.actions
