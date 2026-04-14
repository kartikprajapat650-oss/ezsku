 import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_Admin } from "../../config/ApiConfig";
import { errorHandler, getItem } from "../../utils/helper";
import { useNavigate, Link } from "react-router-dom";

export default function Product() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = getItem("token");
      const res = await axios.post(
        `${BACKEND_URL_Admin}product/getProduct`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res?.data?.status) {
        setProducts(res?.data?.product || []);
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = getItem("token");
      const res = await axios.post(
        `${BACKEND_URL_Admin}product/deleteProduct`,
        { id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res?.data?.status) {
        fetchProducts();
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/product/edit/${id}`);
  };

  const changeStatus = async (id, status) => {
    try {
      const token = getItem("token");
      const newStatus = status === "active" ? "inactive" : "active";
      const res = await axios.post(
        `${BACKEND_URL_Admin}product/productStatus`,
        { id, status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res?.data?.status) {
        fetchProducts();
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="container-fluid">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="card-title mb-0">Product Listing</h4>
                <Link to="/Addproduct">
                  <button className="btn btn-primary">Add Product</button>
                </Link>
              </div>
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product Image</th>
                      <th>Name</th>
                      <th>Status</th>
                      <th width="150">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length > 0 ? (
                      products.map((item, index) => (
                        <tr key={item._id}>
                          <td>{index + 1}</td>
                          <td>
                            {item.product_image ? (
                              <img
                                src={`${BACKEND_URL_Admin}uploads/product/${item.product_image}`}
                                alt="product"
                                width="60"
                                height="60"
                                style={{ objectFit: "cover", borderRadius: "5px" }}
                              />
                            ) : (
                              "No Image"
                            )}
                          </td>
                          <td>{item.name}</td>
                          <td>
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={item.status === "active"}
                                onChange={() => changeStatus(item._id, item.status)}
                              />
                              <label className="form-check-label ms-2">
                                {item.status === "active" ? "Active" : "Inactive"}
                              </label>
                            </div>
                          </td>
                          <td>
                            <button
                              onClick={() => handleEdit(item._id)}
                              className="btn btn-primary btn-sm"
                            >
                              <i className="fa fa-pencil"></i>
                            </button>
                            <button
                              onClick={() => handleDelete(item._id)}
                              className="btn btn-danger btn-sm ms-2"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No Product Found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}