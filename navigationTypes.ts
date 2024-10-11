import { ROUTE } from './constants';

export type RootStackParamList = {
  [ROUTE.HOME]: undefined;
  [ROUTE.PRODUCT]: {id: number};
  [ROUTE.PRODUCT_LIST]: undefined;
};
