// Return the tax amount in dollars for the given price and category
export function calculateTax( price: number,category: string) :number {
   // Use 3% for groceries and 4.75% for all other products
   if(category.toLowerCase() === "groceries")
   {
    return price * 0.03;
   }else{
    return price * 0.0475;
   }
}
