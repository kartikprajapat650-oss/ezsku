import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const [imageBase64, setImageBase64] = useState("");
  const [preview, setPreview] = useState("");

  // fetch product
  useEffect(() => {
    fetch(`${BACKEND_URL_ADMIN}product/getProductById/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const p = data.product;
        setName(p.name);
        setCategory(p.category);
        setPrice(p.price);
        setPreview(p.product_image); // old image URL
      });
  }, [id]);

  // image → base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result); // base64 string
      setPreview(reader.result);     // preview
    };
    reader.readAsDataURL(file);
  };

  // submit without FormData
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      id,
      name,
      category,
      price,
      product_image: imageBase64, // base64
    };

    const res = await fetch(
      `${BACKEND_URL_ADMIN}product/updateProduct`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();

    if (data.status) {
      navigate("/product");
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="container-fluid">
          <div className="card">
            <div className="card-body">
              <h4>Edit Product</h4>

              <form onSubmit={handleSubmit}>
                <input
                  className="form-control mb-3"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  className="form-control mb-3"
                  placeholder="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />

                <input
                  className="form-control mb-3"
                  type="number"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />

                <input
                  type="file"
                  className="form-control mb-3"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    style={{ width: 150, height: 150 }}
                  />
                )}

                <button className="btn btn-primary mt-3">
                  Update Product
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
