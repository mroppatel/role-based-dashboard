import { baseApi } from './baseApi'

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ({page=1, limit=10, search='', role=''} = {}) => ({ url: `/users?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&role=${role}` }),
      providesTags: (result) =>
        result ? [...result.data.map((u) => ({ type: 'Users', id: u.id })), { type: 'Users', id: 'LIST' }] : [{ type: 'Users', id: 'LIST' }]
    }),
    getUser: builder.query({ query: (id) => ({ url: `/users/${id}` }), providesTags: (result, error, id) => [{ type: 'Users', id }] }),
    createUser: builder.mutation({ query: (body) => ({ url: '/users', method: 'POST', body }), invalidatesTags: [{ type: 'Users', id: 'LIST' }] }),
    updateUser: builder.mutation({ query: ({id, ...body}) => ({ url: `/users/${id}`, method: 'PUT', body }), invalidatesTags: (result, error, {id}) => [{ type: 'Users', id }, { type: 'Users', id: 'LIST' }] }),
    deleteUser: builder.mutation({ query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }), invalidatesTags: [{ type: 'Users', id: 'LIST' }] }),
  })
})

export const { useGetUsersQuery, useGetUserQuery, useCreateUserMutation, useUpdateUserMutation, useDeleteUserMutation } = usersApi
