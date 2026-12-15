// Calculates the discount amount based on the original price and discount percentage
export function calculateDiscount(
    price: number, discountPercentage: number) :number {
 const amount = price * (discountPercentage / 100);
    return Math.round (amount * 100)/100;

    // price: $100 
    //discount: 10%
    // discount amount: $10 
    // 100*10%/100
}
