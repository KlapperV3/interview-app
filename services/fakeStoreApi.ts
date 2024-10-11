// outsource dependencies
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

// local dependencies
import { BASE_URL } from "../constants";

export const fakeStoreApi = createApi({
  reducerPath: 'fakeStore',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL
  }),
  endpoints: builder => ({
    getProducts: builder.query<ProductList[], { limit: number; category?:string }>({
      query: ({limit = 10, category}) =>
        category ? `products/category/${category}?limit=${limit}` : `products?limit=${limit}`
    }),
    getCategories: builder.query<string[], void>({
      query: () => 'products/categories',
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,
    }),
  }),
});

export const { useGetProductsQuery, useGetCategoriesQuery, useGetProductByIdQuery } = fakeStoreApi;


export interface ProductList {
  id: number;
  title: string;
  image: string;
  price: number;
  category: string;
  description: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
