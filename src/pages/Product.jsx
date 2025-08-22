import { useEffect, useState } from "react";
import axios from "axios";

function Productscart() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/carts")
      .then((response) => {
      
        const allProducts = response.data.carts.flatMap((cart) => cart.products);

      
        const productsWithExtras = allProducts.map((product) => {
          const price = (Math.random() * 100 + 10).toFixed(2);
          const discount = Math.floor(Math.random() * 50) + 10;
          return {
            ...product,
            price,
            discount,
          };
        });

        setProducts(productsWithExtras);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading products…</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="products-container">
      {products.slice(0, 20).map((product) => (
        <div key={product.id} className="product-item">
          <div className="image-wrapper">
            <span className="discount-label">-{product.discount}%</span>
            <img src={product.thumbnail} alt={product.title} />
            <button className="add-to-cart">Add to Cart</button>
          </div>
          <p className="title">{product.title}</p>
          <p className="price">${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Productscart;
