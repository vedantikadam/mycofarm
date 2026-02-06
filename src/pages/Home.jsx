import ProductCard from "../components/ProductCard";

export default function Home({ products = [], addToCart }) {
  return (
    <>
      <div className="products-container">
        {products.length === 0 ? (
          <p>No products found</p>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}   // 🔴 THIS IS CRITICAL
            />
          ))
        )}
      </div>

      {/* Footer unchanged */}
      <footer className="footer">
        <div className="footer-content">
          <h3>🍄 MycoFarm</h3>
          <p>Fresh & organic mushrooms grown with care.</p>
          <div className="footer-info">
            <p><strong>📍 Address:</strong> Pune, Maharashtra, India</p>
            <p><strong>📞 Phone:</strong> +91 98765 43210</p>
            <p><strong>📧 Email:</strong> support@mycofarm.com</p>
          </div>
        </div>
      </footer>
    </>
  );
}
