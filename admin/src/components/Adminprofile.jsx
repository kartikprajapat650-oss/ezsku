import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "./Layout/Layout";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";
import { FaEdit } from "react-icons/fa";

export default function AdminProfile() {

  const [admin, setAdmin] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {

    const fetchAdminProfile = async () => {

      try {

        const res = await axios.post(`${BACKEND_URL_ADMIN}adminProfile`);

        if (res.data?.status || res.data?.success) {

          const adminData =
            res.data.data ||
            res.data.result ||
            res.data.admin ||
            {};

          setAdmin(adminData);

          if (adminData?.image) {
            setImage(adminData.image);
          }

        } else {
          setError(res.data?.message || "Admin profile not found");
        }

      } catch (err) {
        console.log(err);
        setError("Cannot fetch admin profile");
      } finally {
        setLoading(false);
      }

    };

    fetchAdminProfile();

  }, []);

  // Image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const styles = {

    container: {
      maxWidth: "600px",
      margin: "40px auto",
    },

    title: {
      textAlign: "center",
      marginBottom: "25px",
      fontWeight: "600",
    },

    card: {
      background: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
      textAlign: "center",
    },

    avatarWrapper: {
      position: "relative",
      display: "inline-block",
    },

    avatar: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      objectFit: "cover",
    },

    editIcon: {
      position: "absolute",
      bottom: "5px",
      right: "5px",
      background: "#fff",
      borderRadius: "50%",
      padding: "6px",
      cursor: "pointer",
      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    },

    row: {
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      borderBottom: "1px solid #eee",
      fontSize: "16px",
    },

    label: {
      fontWeight: "600",
      color: "#555",
    },

    value: {
      color: "#333",
    },

    active: {
      color: "green",
      fontWeight: "600",
    }

  };

  return (

    <Layout>

      <div style={styles.container}>

        <h3 style={styles.title}>Admin Profile</h3>

        {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

        {!loading && error && (
          <p style={{ color: "red", textAlign: "center" }}>{error}</p>
        )}

        {!loading && !error && (

          <div style={styles.card}>

            {/* 👇 Image + Pencil */}
            <div style={styles.avatarWrapper}>

              <img
                src={
                  image ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt="admin"
                style={styles.avatar}
              />

              {/* Hidden Input */}
              <input
                type="file"
                id="imageUpload"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />

              {/* Pencil Icon */}
              <label htmlFor="imageUpload" style={styles.editIcon}>
                <FaEdit />
              </label>

            </div>

            {/* Name */}
            <div style={styles.row}>
              <span style={styles.label}>Name :</span>
              <span style={styles.value}>
                {admin?.name || admin?.fullName || admin?.username || "N/A"}
              </span>
            </div>

            {/* Email */}
            <div style={styles.row}>
              <span style={styles.label}>Email :</span>
              <span style={styles.value}>
                {admin?.email || "N/A"}
              </span>
            </div>

            {/* Role */}
            <div style={styles.row}>
              <span style={styles.label}>Role :</span>
              <span style={styles.value}>
                {admin?.role || "Admin"}
              </span>
            </div>

            {/* Status */}
            <div style={styles.row}>
              <span style={styles.label}>Status :</span>
              <span style={styles.active}>Active</span>
            </div>

          </div>

        )}

      </div>

    </Layout>
  );
}