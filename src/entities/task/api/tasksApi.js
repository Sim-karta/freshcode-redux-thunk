import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const getRandomDeadline = () => {
  const date = new Date()
  date.setDate(date.getDate() + Math.floor(Math.random() * 30) + 1)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com'
  }),
  endpoints: builder => ({
    getTasks: builder.query({
      query: () => '/todos?_limit=10',
      transformResponse: data =>
        data.map(task => ({
          ...task,
          deadline: getRandomDeadline()
        }))
    })
  })
})

export const { useGetTasksQuery } = tasksApi
