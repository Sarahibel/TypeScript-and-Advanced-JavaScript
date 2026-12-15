import { calculateDiscount } from "../utils/discountCalculator.js";

export class Product {
  // Return the original price minus the discount amount
  getPriceWithDiscount(): number {
    return this.price - calculateDiscount(this.price, this.discountPercentage);
  }

  // Print this product’s details in the terminal
  displayDetails(): void {
    console.log("Title:", this.title);
    console.log("Description:", this.description);
    console.log("Original price:", this.price);
    console.log("Price after discount:", this.getPriceWithDiscount().toFixed(2));
  }
  // These properties store information about one product
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  discountPercentage: number;

  // The constructor fills in the properties when we create a Product
  constructor(
    id: number, 
    title: string, price: number,
     description: string,
      category: string,
       discountPercentage: number) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.description = description;
    this.category = category;
    this.discountPercentage = discountPercentage;
  }
  
}