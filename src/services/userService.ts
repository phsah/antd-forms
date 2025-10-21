import {createApi} from "@reduxjs/toolkit/query/react";
import {createBaseQuery} from "../utils/createBaseQuery";
import type {IUserItem} from "../types/users/IUserItem";
import type {ILoginResponse} from "../types/users/ILoginResponse.ts";
import {serialize} from "object-to-formdata";
import type {IUserRegister} from "../types/users/IUserRegister.ts";
import type {IResetPasswordRequest} from "../types/users/IResetPasswordRequest.ts";
import type {ILoginRequest} from "../types/users/ILoginRequest.ts";
import type {IResetPasswordConfirm} from "../types/users/IResetPasswordConfirm.ts";

export const userService = createApi({
    reducerPath: 'userService',
    baseQuery: createBaseQuery('users'),
    tagTypes: ['Users'],

    endpoints: (builder) => ({
        getUsers: builder.query<IUserItem[], void>({
            query: () => ({ url: '', method: 'GET' }),
            providesTags: ["Users"]
        }),
        register: builder.mutation<ILoginResponse, IUserRegister>({
            query: (credentials) => ({
                url: 'register/',
                method: 'POST',
                body: serialize(credentials)
            }),
            invalidatesTags: ["Users"]
        }),
        resetPasswordRequest: builder.mutation<void, IResetPasswordRequest>({
            query: (credentials) => ({
                url: 'password-reset-request/',
                method: 'POST',
                body: serialize(credentials)
            })
        }),
        resetPassword: builder.mutation<void, IResetPasswordConfirm>({
            query: (credentials) => ({
                url: 'password-reset-confirm/',
                method: 'POST',
                body: serialize(credentials)
            })
        }),
        login: builder.mutation<ILoginResponse, ILoginRequest>({
            query: (credentials) => ({
                url: 'login/',
                method: 'POST',
                body: serialize(credentials)
            })
        }),

        // ✅ Google Login endpoint
        googleLogin: builder.mutation<ILoginResponse, { id_token: string; recaptcha_token: string }>({
            query: (credentials) => ({
                url: 'google-login/',
                method: 'POST',
                body: credentials, // ⚡ JSON, без serialize
                headers: {
                    'Content-Type': 'application/json', // обов’язково
                },
            }),
        }),
    }),
});

export const {
    useGetUsersQuery,
    useRegisterMutation,
    useLoginMutation,
    useResetPasswordRequestMutation,
    useResetPasswordMutation,
    useGoogleLoginMutation, // додаємо hook для Google Login
} = userService;