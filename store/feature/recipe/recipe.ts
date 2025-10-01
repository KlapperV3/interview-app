//service qui effectue la requête vers l'api des recettes
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BASE_URL} from '../../../constants';

type Recipe = {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  cookTimeMinutes: number;
  servings: number;
  difficulty: number;
};
// On définie le service en utilisant l'url et les endpoints attendus
export const recipesApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  endpoints: builder => ({
    getRecipe: builder.query<Recipe, number>({
      query: id => `recipes/${id}`,
    }),
  }),
});

//Export du hook vers le composant revipescreen
export const {useGetRecipeQuery} = recipesApi;
