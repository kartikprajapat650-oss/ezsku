import React, { useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_User } from "../../config/ApiConfig";
import { errorHandler } from "../../utils/helper";
import { useNavigate, Link } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    status: 1,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${BACKEND_URL_User}register`,
        {
          ...formData,
          status: Number(formData.status),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("User added successfully");
      navigate("/user");
    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="row page-titles">
          <div className="col-md-5">
            <h3 className="text-primary">Add User</h3>
          </div>
          <div className="col-md-7">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/user">User Management</Link>
              </li>
              <li className="breadcrumb-item active">Add User</li>
            </ol>
          </div>
        </div>

        <div className="container-fluid">
          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Mobile</label>
                  <input
                    type="text"
                    name="mobile"
                    className="form-control"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label>Status</label>
                  <select
                    name="status"
                    className="form-control"
                    onChange={handleChange}
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary">
                  Add User
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
