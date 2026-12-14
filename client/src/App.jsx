import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:4001";

function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  async function fetchProducts() {
    try {
      setIsLoading(true);
      setIsError(false);
      const response = await axios.get(`${API_URL}/products`);
      console.log(response);
      setProducts(response.data.data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(id) {
    await axios.delete(`${API_URL}/products/${id}`);
    await fetchProducts();
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Fetching Error...</p>;
  }

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price} Baht</h2>
              <p>Product description: {product.description}</p>
            </div>
            <button className="delete-button" onClick={() => handleDelete(product.id)}>
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
