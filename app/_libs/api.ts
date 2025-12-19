import axios from "axios";
import { Product } from "../_type";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
});

type ProductsResponse = {
  products: Product[];
  id: number;
  total: number;
  skip: number;
  limit: number;
};

export const getProducts = async (page: number): Promise<ProductsResponse> => {
  const limit = 12;
  const skip = (page - 1) * limit;
  const res = await api.get(`/products?limit=${limit}&skip=${skip}`);
  return res.data as ProductsResponse;
};

export const getProductsById = async (
  id: string | number
): Promise<Product> => {
  const res = await api.get(`/products/${id}`);
  return res.data as Product;
};

export const getCategories = async (): Promise<string[]> => {
  const res = await api.get("/products/categories");
  return res.data;
};

export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  const res = await api.get(`/products/category/${category}`);
  return res.data.products;
};
