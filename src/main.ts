// Import the class and functions used by the application
import { Product } from "./models/Product.js";
import { getProduct } from "./services/apiServices.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
//first test one product 
const testProduct = new Product(
    1,"Test Product",100,"A product for testing","groceries",10
);
const savedDiscount = calculateDiscount(testProduct.price,testProduct.discountPercentage);
console .log ("Discount saved:", savedDiscount); //10
 console .log("Grocery tax:", calculateTax(testProduct.price, testProduct.category));// a category that return $3
 console.log("other category tax:", calculateTax(100,"mascara"));// Mascara a category that return $4.75

 // Then fetch and display products from the API

// Fetch the products and display them without blocking while we wait
async function main() {
    try {
        // Wait for the API to return its products array
        const products = await getProduct();
        // Create one Product object for each item in the array
        for (const item of products) {
            const productItem = new Product(
                item.id,
                item.title,
                item.price,
                item.description,
                item.category,
                item.discountPercentage
            );
      // Calculate tax on the original price and print the details.
      const tax = calculateTax(productItem.price, productItem.category);
      productItem.displayDetails();
      console.log("Price with tax:", (productItem.price + tax).toFixed(2));
      //console.log("---------------------------");
    }
} catch (error) {
        // Show an error if fetching or displaying products fails
        handleError(error);
    }
}


// Start the application
main();
// Check the error type before displaying its message
function handleError(error: unknown): void {
    if (error instanceof Error) {
        console.error("An error occurred:", error.message);
    } else {
        console.error("An unexpected error occurred:", error);
    }
}

