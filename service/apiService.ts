import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../constants";


export const apiSlice = createApi({
    reducerPath : 'api',
    baseQuery : fetchBaseQuery({baseUrl : BASE_URL}),
    endpoints: (build) => ({
        // Get a list of users, no parameters needed so void
        getUsers : build.query<User[], void>({
            query : () => 'users'
        }),
        // Get a list of products, no parameters needed so void
        getProducts : build.query<Product[], void>({
            query : () => 'products'
        })
    })
});

export const { useGetProductsQuery, useGetUsersQuery } = apiSlice;