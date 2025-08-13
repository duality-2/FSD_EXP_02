import { Product } from "../data/types";
import products from "../data/products";

const fetchProducts = async (): Promise<Product[]> => {
  // Simulating an API call with a delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 1000);
  });
};

export { fetchProducts };
