import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "./Layout/Layout";
import { BACKEND_URL_ADMIN1 } from "../config/ApiConfig";
import { errorHandler } from "../utils/helper";

export default function Dashboard() {

  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    deliveredOrders: 0,
    totalRevenue: 0,
    latestUsers: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.post(`${BACKEND_URL_ADMIN1}dashboard`);

      //  FIX HERE
      setDashboard(res?.data?.data || {});
      setLoading(false);

    } catch (error) {
      errorHandler(error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center mt-5">
          <h4>Loading Dashboard...</h4>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page-wrapper">

        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
           <h3 className="text-primary">Dashboard</h3>
          </div>
        </div>

        <div className="container-fluid">
          <div className="row">

            <DashboardCard title="Total Users" value={dashboard.totalUsers || 0} />
            <DashboardCard title="Total Products" value={dashboard.totalProducts || 0} />
            <DashboardCard title="Total Categories" value={dashboard.totalCategories || 0} />
            <DashboardCard title="Total Orders" value={dashboard.totalOrders || 0} />
            <DashboardCard title="Order Delivered" value={dashboard.deliveredOrders || 0} />
            <DashboardCard title="Total Revenue" value={`₹ ${dashboard.totalRevenue || 0}`} />

          </div>

          {/* Latest Users Table */}
          <div className="row">
            <div className="col-lg-12">
              <div className="card">
                <div className="card-title">
                  <h4>Latest Users</h4>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-de mb-0">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboard.latestUsers?.length > 0 ? (
                          dashboard.latestUsers.map((user, index) => (
                            <tr key={user._id}>
                              <td>{index + 1}</td>
                              <td>{user.name}</td>
                              <td>{user.email}</td>
                              <td>
                                {new Date(user.createdAt).toLocaleString()}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="text-center">
                              No Users Found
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

        </div>
      </div>
    </Layout>
  );
}


/* Reusable Card Component */
const DashboardCard = ({ title, value }) => {
  return (
    <div className="col-lg-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="stat-widget-seven">
            <div className="row">
              <div className="col-7">
                <h5>{title}</h5>
              </div>
              <div className="col-5 text-right">
                <h4>{value}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};