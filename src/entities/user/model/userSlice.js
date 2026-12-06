import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getUser } from '../api/userApi'

const USER_SLICE_NAME = 'user'

const initialState = {
  user: {},
  isFeatching: false,
  error: null
}

export const getUserThunk = createAsyncThunk(
  `${USER_SLICE_NAME}/getUser`,
  async (payload, thunkAPI) => {
    try {
      const { data } = await getUser()
      const [user] = data.results
      return user
    } catch (err) {
      return thunkAPI.rejectWithValue({ message: err.message })
    }
  }
)

const userSlice = createSlice({
  initialState,
  name: USER_SLICE_NAME,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getUserThunk.pending, state => {
      state.isFeatching = true
      state.error = null
    })
    builder.addCase(getUserThunk.fulfilled, (state, { payload }) => {
      state.user = payload
      state.isFeatching = false
    })
    builder.addCase(getUserThunk.rejected, (state, { payload }) => {
      state.error = payload
      state.isFeatching = false
    })
  }
})

const { reducer, actions } = userSlice

export default reducer
