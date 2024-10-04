// store/api.ts
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BASE_URL} from '../constants';

const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  endpoints: builder => ({
    fetchProducts: builder.query({
      query: () => 'products/1',
    }),
  }),
});

// Export hooks for usage in functional components
export const {useFetchProductsQuery} = api;

// Export the API slice reducer
export default api;
