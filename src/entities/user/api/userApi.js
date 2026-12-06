import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://randomuser.me/api'
  }),
  endpoints: builder => ({
    getUser: builder.query({
      query: () => '/',
      transformResponse: ({ results }) => results[0]
    })
  })
})

export const { useGetUserQuery } = userApi
