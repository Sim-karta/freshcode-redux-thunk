import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'
import { getTodos } from '../api/tasksApi'

const TASKS_SLICE_NAME = 'tasks'

const getRandomDeadline = () => {
  const date = new Date()
  date.setDate(date.getDate() + Math.floor(Math.random() * 30) + 1)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const initialState = {
  tasks: [],
  isFetching: false,
  error: null
}

export const getTasksThunk = createAsyncThunk(
  `${TASKS_SLICE_NAME}/getTasks`,
  async (payload, thunkAPI) => {
    try {
      const { data } = await getTodos()
      return data.map(task => ({
        ...task,
        deadline: getRandomDeadline()
      }))
    } catch (err) {
      return thunkAPI.rejectWithValue({ message: err.message })
    }
  }
)

const tasksSLice = createSlice({
  initialState,
  name: TASKS_SLICE_NAME,
  reducers: {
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
  },
  extraReducers: builder => {
    builder.addCase(getTasksThunk.pending, state => {
      state.isFetching = true
      state.error = null
    })
    builder.addCase(getTasksThunk.fulfilled, (state, { payload }) => {
      state.tasks = payload
      state.isFetching = false
    })
    builder.addCase(getTasksThunk.rejected, (state, { payload }) => {
      state.error = payload
      state.isFetching = false
    })
  }
})

const { reducer, actions } = tasksSLice

export const { addTask, deleteTask, updateTask } = actions

export default reducer
