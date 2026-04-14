import React, { useState } from "react";
import axios from "axios";
import { errorHandler, setItem, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import {  useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";


export default function AddProduct() {
  const navigate = useNavigate(); // Agar ek page se dusre page pe jana hai to useNavigate() use hota hai
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Handles Form's Submit Event
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name,
      
      price
    };

    try {
      const token = getItem("token");
      // console.log(token);
      const res = await axios.post(`${BACKEND_URL_ADMIN}product/addProduct`, formData,{
        headers:{Authorization:`Bearer ${token}`}
      });
      if (res?.data?.status) {

        // setItem("token", res?.data?.token);
        // SetItem => utiles/helper me react-secure-storage ki ek library use ki hai ye data ko encrpt karle store karegi, getItem => data get karne ke liye hota hai helper me check kar lena
        setItem("name", name)

        toast.success(res?.data?.message || "  Product Added Successfully!");
        // toast => Library hai popup ke liye | success, error | use accordingly

        setTimeout(() => {
          navigate("/product");
        }, 1000);
      }
    } catch (error) {
      // Global Error handler => Check in helper.js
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
                  <h4>Add Product</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="name"
                        onChange={(e) => {
                        setName(e.target.value);
                        }}
                      />
                    </div>
                   
                     <div className="form-group">
                      <label>Price</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="price"
                        onChange={(e) => {
                          setPrice(e.target.value);
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                    >
                      Add Product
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