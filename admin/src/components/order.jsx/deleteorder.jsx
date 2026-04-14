import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";

export default function DeleteOrder() {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      toast.error("Order ID is required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("adminToken");

      const res = await axios.delete(
        `${BACKEND_URL_ADMIN}order/deleteOrder/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {
        toast.success(res.data.message || "Order Deleted Successfully");

        setId("");

        setTimeout(() => {
          navigate("/order");
        }, 1000);
      } else {
        toast.error(res?.data?.message || "Delete Failed");
      }

    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h4 className="mb-3">Delete Order</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Order ID</label>
            <input
              type="text"
              className="form-control"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Enter Order ID"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-danger w-100"
          >
            {loading ? "Deleting..." : "Delete Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
