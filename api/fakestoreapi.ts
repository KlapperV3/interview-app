import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {StoreItem} from '../models/store-item.entity';
import {BASE_URL} from '../constants';

// Define a service using a base URL and expected endpoints
export const fakestoreApi = createApi({
  reducerPath: 'fakestore',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  endpoints: builder => ({
    getProductsList: builder.query<
      Array<{category: string; data: Array<StoreItem>; type: string}>,
      void
    >({
      query: () => 'products',
      transformResponse: (rawResult: Array<StoreItem>) => {
        const transformedData: Array<{
          category: string;
          type: string;
          data: Array<StoreItem>;
        }> = [];
        for (const item of rawResult) {
          const index = transformedData.findIndex(
            el => el.category == item.category,
          );
          if (index === -1) {
            transformedData.push({
              category: item.category,
              type: 'Text',
              data: [item],
            });
          } else {
            transformedData[index].data.push({...item});
          }
        }
        return transformedData;
      },
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {useGetProductsListQuery} = fakestoreApi;
