## REACT Custom Hook that simplifies the process of fetching data from an API.

- In this project, I created a simple React application that shows product data from an online API. Instead of writing the same data-fetching code again and again, I created a custom React hook called useFetch.

- The useFetch hook takes an API link as input. When the page loads, it sends a request to that link and tries to get data from the server. While the data is being fetched, it shows a loading message on the screen. If something goes wrong, like no internet connection or a failed request, it shows an error message.

- When the data is successfully received, the hook stores it and sends it back to the component that is using it. This keeps the main component clean and easy to read.
  
- The Products component uses the useFetch hook to get product information such as image, title, price, and description. It then displays all products in a grid layout. If a product image is missing or broken, a placeholder image is shown instead so the layout does not break.
  
- I also added simple styling to make the layout responsive and easy to view. The page title stays fixed at the top while scrolling, and loading or error messages appear in the center of the screen.

- DEPLOYMENT ON NETLIFY : https://jayantreactassignment3.netlify.app/
- GITHUB REPOSITORY LINK : https://github.com/JayantDewangan/React-assignment
