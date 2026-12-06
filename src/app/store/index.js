import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../../entities/task/model/tasksSlice'
import { tasksApi } from '../../entities/task/api/tasksApi'
import { userApi } from '../../entities/user/api/userApi'

const store = configureStore({
  reducer: {
    tasksList: tasksReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
    [userApi.reducerPath]: userApi.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(tasksApi.middleware, userApi.middleware)
})

export default store
