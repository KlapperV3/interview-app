export {};

declare global {
  interface User {
    id: number;
    username: string;
    email: string;
    password: string;
  }

  interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  }
}