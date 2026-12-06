import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../../entities/task/model/tasksSlice'
import userReducer from '../../entities/user/model/userSlice'
import { tasksApi } from '../../entities/task/api/tasksApi'

const store = configureStore({
  reducer: {
    tasksList: tasksReducer,
    userCard: userReducer,
    [tasksApi.reducerPath]: tasksApi.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(tasksApi.middleware)
})

export default store
