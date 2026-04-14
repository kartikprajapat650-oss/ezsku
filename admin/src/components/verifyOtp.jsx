import React, { useEffect, useState } from "react";
import axios from "axios";
import { errorHandler, setItem, getItem } from "../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";

export default function Verifyotp() {
  const navigate = useNavigate();// Agar ek page se dusre page pe jana hai to useNavigate() use hota hai

  const [email, setEmail] = useState("");
  const [otp, setotp] = useState("");

  useEffect(() => {
    const mail = getItem("email");
    if (!mail) {
      navigate("/");
      return;
    }
    setEmail(mail);
  }, [navigate]);
  // Handles Form's Submit Event
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp) {
      toast.error("OTP is required");
      return;
    }

    const formData = {
      email,
      otp,
    };

    try {
      const res = await axios.post(
       ` ${BACKEND_URL_ADMIN}verifyotp`,
        formData
      );

      if (res?.data?.status) {
        setItem("token", res?.data?.access_token);
                // SetItem => utiles/helper me react-secure-storage ki ek library use ki hai ye data ko encrpt karle store karegi, getItem => data get karne ke liye hota hai helper me check kar lena

        toast.success(res?.data?.message || "OTP Verified Successfully");
        // toast => Library hai popup ke liye | success, error | use accordingly

        setTimeout(() => {
          navigate("/resetPassword");
        }, 1000);
      }
    } catch (error) {
            // Global Error handler => Check in helper.js
      errorHandler(error);
    }
  };

  const handleResend = async () => {
    try {
      const res = await axios.post(
       ` ${BACKEND_URL_ADMIN}resetOtp`,
        { email }
      );

      if (res?.data?.status) {
        toast.success(res?.data?.message || "OTP Resent Successfully");
                // toast => Library hai popup ke liye | success, error | use accordingly

      }
    } catch (error) {
                  // Global Error handler => Check in helper.js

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
                  <h4>Verify OTP</h4>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>OTP</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter OTP"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setotp(e.target.value)}
                      />
                    </div>

                    <div className="checkbox">


                      <button
                        type="button"
                        onClick={handleResend}
                        className="btn btn-link pull-right p-0"
                      >
                        ResetOtp?
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                    >
                      Verify OTP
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