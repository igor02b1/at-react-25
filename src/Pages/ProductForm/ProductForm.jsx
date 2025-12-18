import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductForm.css"

function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    if (id) {
      fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setValue("title", data.title);
          setValue("price", data.price);
          setValue("description", data.description);
          setValue("category", data.category);
        });
    }
  }, [id, setValue]);

  const onSubmit = (data) => {
    const url = id ? `https://dummyjson.com/products/${id}` : "https://dummyjson.com/products/add";
    const method = id ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((resData) => {
        setFeedback(id ? "Produto atualizado com sucesso!" : `Produto criado com sucesso! ID: ${resData.id}`);
        setTimeout(() => {
        navigate("/"); 
      }, 2000);
      });
  };

  return (
    <div className="form-container">
      <form className="product-form" onSubmit={handleSubmit(onSubmit)}>
        <h2>{id ? "Editar Produto" : "Novo Produto"}</h2>
        
        {feedback && <div className="feedback-msg">{feedback}</div>}

        <div className="form-group">
          <input 
            {...register("title", { required: "O título é obrigatório" })} 
            placeholder="Título do Produto" 
          />
          {errors.title && <span className="error-message">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <input 
            type="number" 
            step="0.01" 
            {...register("price", { required: "O preço é obrigatório" })} 
            placeholder="Preço (Ex: 99.90)" 
          />
          {errors.price && <span className="error-message">{errors.price.message}</span>}
        </div>

        <div className="form-group">
          <textarea 
            {...register("description", { required: "A descrição é obrigatória" })} 
            placeholder="Descrição detalhada" 
          />
          {errors.description && <span className="error-message">{errors.description.message}</span>}
        </div>

        <div className="form-group">
          <input {...register("category")} placeholder="Categoria" />
        </div>

        <button type="submit" className="btn-submit">
          {id ? "Salvar Alterações" : "Cadastrar Produto"}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;