import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../../entities/task/model/tasksSlice'
import userReducer from '../../entities/user/model/userSlice'

const store = configureStore({
  reducer: {
    tasksList: tasksReducer,
    userCard: userReducer
  }
})

export default store
