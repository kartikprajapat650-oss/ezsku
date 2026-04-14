import React, { useState } from "react";
import axios from "axios";
import { errorHandler } from "../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Handles Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Password & Confirm Password do not match");
      return;
    }

    const formData = {
      email,
      password,
      confirm_password: confirmPassword,
    };

    try {
      const res = await axios.post(
        `${BACKEND_URL_ADMIN}resetPassword`,
        formData
      );

      if (res?.data?.status) {
        toast.success(
          res?.data?.message || "Password Reset Successfully!"
        );

        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error) {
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
                  <h4>Reset Password</h4>
                  <p className="text-muted">
                    Enter your new password
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Email address</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter Email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>New Password</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="New Password"
                        required
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>Confirm Password</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Confirm Password"
                        required
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                    >
                      Reset Password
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
