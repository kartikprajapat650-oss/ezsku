import React, { useState } from "react";
import axios from "axios";
import { errorHandler, setItem, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";

export default function AddCategory() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryImage, setCategoryImage] = useState(null); //  NEW

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const token = getItem("token");

      // IMPORTANT: FormData use karo
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("category_image", categoryImage); //  IMAGE

      const res = await axios.post(
        `${BACKEND_URL_ADMIN}category/addCategory`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data", //  token
          },
        }
      );

      if (res?.data?.status) {

        setItem("name", name);

        toast.success(res?.data?.message || "Category Added Successfully!");

        setTimeout(() => {
          navigate("/category");
        }, 1000);
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <div id="main-wrapper">
      <div className="unix-login">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="login-content card">
                <div className="login-form">

                  <h4>Add Category</h4>

                  <form onSubmit={handleSubmit} encType="multipart/form-data">

                    {/* NAME */}
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="name"
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    {/* PRICE */}
                    <div className="form-group">
                      <label>Price</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="price"
                        onChange={(e) => setPrice(e.target.value)}
                      />
                    </div>

                    {/*  IMAGE INPUT */}
                    <div className="form-group">
                      <label>Category Image</label>
                      <input
                        type="file"
                        className="form-control"
                        onChange={(e) => setCategoryImage(e.target.files[0])}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                    >
                      Add Category
                    </button>

                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}