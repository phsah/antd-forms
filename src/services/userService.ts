import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IUserItem } from "../types/users/IUserItem";

export const userService = createApi({
    reducerPath: 'userService',
    baseQuery: fetchBaseQuery({ baseUrl: "http://127.0.0.1:4099/users/" }),
    tagTypes: ['Users'],

    endpoints: (builder) => ({
        // GET всіх користувачів
        getUsers: builder.query<IUserItem[], void>({
            query: () => '', 
            providesTags: ["Users"]
        }),

        
        registerUser: builder.mutation({
            query: (userData: Partial<IUserItem>) => ({
                url: 'register/', 
                method: 'POST',
                body: userData,
            }),
            invalidatesTags: ["Users"]
        })
    }),
});

export const {
    useGetUsersQuery,
    useRegisterUserMutation
} = userService;