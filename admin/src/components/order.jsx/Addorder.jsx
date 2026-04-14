import React, { useState } from "react";
import axios from "axios";
import { errorHandler } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";

export default function AddOrder() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    product: "",
    quantity: "",
    price: "",
    address: "",
    status: ""
  });

  const [loading, setLoading] = useState(false);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, product, quantity, price, address, status } = formData;

    if (!name || !product || !quantity || !price || !address || !status) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${BACKEND_URL_ADMIN}order/createOrder`,
        formData,
      );

      if (res?.data?.status) {
        toast.success(res?.data?.message || "Order Added Successfully!");

        setFormData({
          name: "",
          product: "",
          quantity: "",
          price: "",
          address: "",
          status: ""
        });

        setTimeout(() => {
          navigate("/order");
        }, 1000);
      }

    } catch (error) {
      errorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h4>Add Order</h4>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Name</label>
            <input type="text" name="name" className="form-control"
              value={formData.name} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label>Product</label>
            <input type="text" name="product" className="form-control"
              value={formData.product} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label>Quantity</label>
            <input type="number" name="quantity" className="form-control"
              value={formData.quantity} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label>Price</label>
            <input type="number" name="price" className="form-control"
              value={formData.price} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label>Address</label>
            <textarea name="address" className="form-control"
              value={formData.address} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select name="status" className="form-control"
              value={formData.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? "Adding..." : "Add Order"}
          </button>

        </form>
      </div>
    </div>
  );
}
