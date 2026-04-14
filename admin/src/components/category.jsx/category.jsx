import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_Admin } from "../../config/ApiConfig";
import { errorHandler, getItem } from "../../utils/helper";
import { useNavigate, Link } from "react-router-dom";

export default function Category() {

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  // GET CATEGORY
  const fetchCategories = async () => {
    try {

      const token = getItem("token");

      const res = await axios.post(
        `${BACKEND_URL_Admin}category/getCategory`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {
        setCategories(res?.data?.category || []);
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  // DELETE CATEGORY
  const handleDelete = async (id) => {

    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {

      const token = getItem("token");

      const res = await axios.post(
        `${BACKEND_URL_Admin}category/deleteCategory`,
        { id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {
        alert("Category deleted successfully");
        fetchCategories();
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  // EDIT CATEGORY
  const handleEdit = (id) => {
    navigate(`/category/edit/${id}`);
  };

  // STATUS TOGGLE
  const changeStatus = async (id, status) => {

    try {

      const token = getItem("token");

      const newStatus = status === "active" ? "inactive" : "active";

      const res = await axios.post(
        `${BACKEND_URL_Admin}category/categoryStatus`,
        {
          id: id,
          status: newStatus
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {
        fetchCategories();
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

                <h4 className="card-title mb-0">Category Listing</h4>

                <Link to="/addcategory">
                  <button className="btn btn-primary">
                    Add Category
                  </button>
                </Link>

              </div>

              <div className="table-responsive">

                <table className="table table-bordered table-hover">

                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Category Image</th>
                      <th>Name</th>
                      <th>Status</th>
                      <th width="150">Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {categories.length > 0 ? (

                      categories.map((item, index) => (

                        <tr key={item._id}>

                          <td>{index + 1}</td>

                          {/*  IMAGE COLUMN */}
                          <td>
                            {item.category_image ? (
                              <img
                                src={`${BACKEND_URL_Admin}uploads/category/${item.category_image}`}
                                alt="category"
                                width="60"
                                height="60"
                                style={{ objectFit: "cover", borderRadius: "5px" }}
                              />
                            ) : (
                              "No Image"
                            )}
                          </td>

                          {/*  NAME */}
                          <td>{item.name}</td>

                          {/* STATUS */}
                          <td>
                            <div className="form-check form-switch">

                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={item.status === "active"}
                                onChange={() =>
                                  changeStatus(item._id, item.status)
                                }
                              />

                              <label className="form-check-label ms-2">
                                {item.status === "active"
                                  ? "Active"
                                  : "Inactive"}
                              </label>

                            </div>
                          </td>

                          {/* ACTION */}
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
                          No Category Found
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