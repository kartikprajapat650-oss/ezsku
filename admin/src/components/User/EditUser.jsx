import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_User } from "../../config/ApiConfig";
import { errorHandler } from "../../utils/helper";
import { useNavigate, Link, useParams } from "react-router-dom";

export default function EditUser() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    status: 1,
  });

  // GET SINGLE USER DATA
  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {

      const res = await axios.post(`${BACKEND_URL_User}getUser`, {
        id: id
      });

      if (res?.data?.status) {
        setFormData(res.data.result);
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // UPDATE USER
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(`${BACKEND_URL_User}editUser`, {
        id: id,
        ...formData,
      });

      if (res?.data?.status) {
        alert("User updated successfully");
        navigate("/user");
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">

        <div className="row page-titles">
          <div className="col-md-5">
            <h3 className="text-primary">Edit User</h3>
          </div>

          <div className="col-md-7">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/user">User Management</Link>
              </li>
              <li className="breadcrumb-item active">Edit User</li>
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
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Mobile</label>
                  <input
                    type="text"
                    name="mobile"
                    className="form-control"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label>Status</label>
                  <select
                    name="status"
                    className="form-control"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary">
                  Update User
                </button>

              </form>

            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}