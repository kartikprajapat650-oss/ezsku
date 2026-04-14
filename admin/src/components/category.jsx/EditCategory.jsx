import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../Layout/Layout";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import { errorHandler, getItem } from "../../utils/helper";
import { toast } from "react-toastify";

export default function EditCategory() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    category_image: null,
    status: "",
  });

  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCategory();
    }
  }, [id]);

  // Fetch category data
  const fetchCategory = async () => {
    try {

      const token = getItem("token");

      const res = await axios.post(
        `${BACKEND_URL_ADMIN}category/getcategory/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res?.data?.status) {

        const data = res.data.data;

        setFormData({
          name: data.name || "",
          category_image: null,
          status: data.status || "",
        });

        setPreview(data.category_image || "");
      }

    } catch (error) {
      errorHandler(error);
    }
  };

  // Handle text change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image change
  const handleImage = (e) => {

    const file = e.target.files[0];

    if (file) {

      setFormData({
        ...formData,
        category_image: file,
      });

      setPreview(URL.createObjectURL(file));
    }
  };

  // Submit form
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!formData.name || !formData.status) {
      toast.error("All fields are required");
      return;
    }

    try {

      setLoading(true);

      const token = getItem("token");

      const data = new FormData();

      data.append("name", formData.name);
      data.append("status", formData.status);

      if (formData.category_image) {
        data.append("category_image", formData.category_image);
      }

      const res = await axios.post(
        `${BACKEND_URL_ADMIN}category/editCategory/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res?.data?.status) {

        toast.success(res?.data?.message || "Category Updated Successfully");

        setTimeout(() => {
          navigate("/category");
        }, 1000);
      }

    } catch (error) {
      errorHandler(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>

      <div className="page-wrapper">
        <div className="container-fluid">

          <div className="card">
            <div className="card-body">

              <h4 className="card-title mb-4">Edit Category</h4>

              <form onSubmit={handleSubmit}>

                {/* Category Name */}
                <div className="form-group mb-3">
                  <label>Category Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Category Image */}
                <div className="form-group mb-3">
                  <label>Category Image</label>

                  {preview && (
                    <div style={{ marginBottom: "10px" }}>
                      <img
                        src={preview}
                        alt="preview"
                        style={{ width: "120px", height: "80px", objectFit: "cover" }}
                      />
                    </div>
                  )}

                  <input
                    type="file"
                    className="form-control"
                    onChange={handleImage}
                  />
                </div>

                {/* Status */}
                <div className="form-group mb-3">
                  <label>Status</label>
                  <select
                    name="status"
                    className="form-control"
                    value={formData.status}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update Category"}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

    </Layout>
  );
}