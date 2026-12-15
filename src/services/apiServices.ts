// Import our custom error for unsuccessful API responses
import { NetworkError } from "../utils/errorHandler.js";

// An async function returns a Promise containing the products
export async function getProduct() {
  try {
    // Wait for DummyJSON to respond with three products
    const response = await fetch("https://dummyjson.com/products?limit=3");

    // Check for HTTP errors 
    if (!response.ok) {
      throw new NetworkError(`Failed to fetch products: ${response.status}`);
    }

    // Convert the response to JavaScript data and return its products array
    const data = await response.json();
    return data.products;
  } catch (error) {
    // Pass the error to the function that called getProduct
    throw error;
  }
}
