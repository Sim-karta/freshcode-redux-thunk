import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const TASKS_SLICE_NAME = 'tasks'

const initialState = {
  tasks: [],
}

const tasksSLice = createSlice({
  initialState,
  name: TASKS_SLICE_NAME,
  reducers: {
    setTasks: (state, { payload }) => {
      state.tasks = payload
    },
    addTask: (state, { payload }) => {
      state.tasks = [
        ...state.tasks,
        { id: uuidv4(), isDone: false, ...payload }
      ]
    },
    deleteTask: (state, { payload }) => {
      state.tasks = state.tasks.filter(task => task.id !== payload)
    },
    updateTask: (state, { payload }) => {
      const taskIndex = state.tasks.findIndex(task => task.id === payload.id)
      state.tasks[taskIndex] = { ...state.tasks[taskIndex], ...payload.body }
    }
  }
})

const { reducer, actions } = tasksSLice

export const { setTasks, addTask, deleteTask, updateTask } = actions

export default reducer
