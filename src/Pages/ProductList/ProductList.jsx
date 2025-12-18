import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './ProductList.css'

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" })
        .then(() => {
          setProducts(products.filter((p) => p.id !== id));
          setMessage("Produto excluído com sucesso!");
          setTimeout(() => setMessage(""), 3000);
        });
    }
  };

  if (loading) return <p>Carregando Produtos...</p>;

  return (
    <div className="product-container">
      {message && <p style={{ color: "green" }}>{message}</p>}
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.thumbnail} className="thumbnail" alt={product.title} />
            <div style={{ flex: 1 }}>
              <Link to={`/produtos/${product.id}`}><strong>{product.title}</strong></Link>
              <p>R$ {product.price}</p>
            </div>
            <div className="product-list-buttons">
              <button className="btn-edit" onClick={() => navigate(`/novo/${product.id}`)}>Editar</button>
              <button className="btn-delete" onClick={() => handleDelete(product.id)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;