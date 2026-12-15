Reflection Document:

For this project, I created an e-commerce product system using TypeScript and the DummyJSON products API. The application fetches products and displays their information, including the title, description, original price, price after discount, and price with tax. To run the e-commerce project we need these commands npx tsc, node dist/main.js.

I used TypeScript to add types to my code. For example, I used number for the price and string for the product title. This helped me understand what kind of information each property and function should use. I also created separate files for the product class, API services, discount calculation, tax calculation, and error handling. This made the code easier for me to read and follow.

To use object-oriented programming, I created a Product class with properties like id, title, price, and category. I used a constructor to give each product its values. I also added methods to display the product details and calculate the price after the discount. In main.ts, I created a new Product object for each item returned by the API.

One challenge I had was understanding how the product information moves from the API to my Product class. I learned that the API returns an object containing a products array. Then I can loop through that array and pass each item’s information to the constructor. I also had trouble running my TypeScript file because I was in the wrong folder in the terminal. I learned to check my location and use the correct file path.

For asynchronous operations, I used async and await with fetch to wait for the API response. I used try/catch to handle errors and created a NetworkError class for unsuccessful responses. This project helped me understand how the files work together and how to use data from an API in my own classes.
