import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {

    fetch(`https://dummyjson.com/products/${id}`, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Carregando detalhes...</p>;

  return (
    <div>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><strong>Categoria:</strong> {product.category}</p>
      <p><strong>Preço:</strong> ${product.price}</p>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {product.images?.map((img, index) => (
          <img key={index} src={img} alt={product.title} width="150" />
        ))}
      </div>
    </div>
  );
}

export default ProductDetail;