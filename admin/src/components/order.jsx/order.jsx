import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_Admin } from "../../config/ApiConfig";
import { errorHandler, getItem } from "../../utils/helper";
import { Link } from "react-router-dom";

export default function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Get All Orders
  const fetchOrders = async () => {
    try {
      const res = await axios.post(`${BACKEND_URL_Admin}order/getAllOrders`);
      setOrders(res?.data?.orders || []);
    } catch (error) {
      errorHandler(error);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      const token = getItem("token");
      const newStatus = status === "active" ? "inactive" : "active";

      const res = await axios.post(
        `${BACKEND_URL_Admin}order/orderStatus`,
        { id, status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {
        fetchOrders();
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">

        {/* Breadcrumb */}
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-primary">Order Management</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">
                Order Management
              </li>
            </ol>
          </div>
        </div>

        <div className="container-fluid">
          <div className="card">
            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="card-title mb-0">Order Listing</h4>
                <Link to="/addorder">
                  <button className="btn btn-primary">
                    Add Order
                  </button>
                </Link>
              </div>

              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Address</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.length > 0 ? (
                      orders.map((order, index) => (
                        <tr key={order._id}>
                          <td>{index + 1}</td>
                          <td>{order.name}</td>
                          <td>{order.product}</td>
                          <td>₹ {order.price}</td>
                          <td>{order.quantity}</td>
                          <td>{order.address}</td>
                          <td>
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={order.status === "active"}
                                onChange={() =>
                                  changeStatus(order._id, order.status)
                                }
                              />
                              <label className="form-check-label ms-2">
                                {order.status === "active"
                                  ? "Active"
                                  : "Inactive"}
                              </label>
                            </div>
                          </td>
                          <td>
                            <Link to={`/editorder/${order._id}`}>
                              <button className="btn btn-sm btn-primary">
                                Edit
                              </button>
                            </Link>

                            <Link to={`/deleteorder/${order._id}`}>
                              <button className="btn btn-sm btn-danger ms-2">
                                Delete
                              </button>
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="9" className="text-center">
                          No Orders Found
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