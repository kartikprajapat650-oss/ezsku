import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_user ,BACKEND_URL_User} from "../../config/ApiConfig";
import { errorHandler } from "../../utils/helper";
import { Link } from "react-router-dom";

export default function User() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  // GET USERS
  const fetchUsers = async () => {
    try {

      const res = await axios.post(`${BACKEND_URL_user}getAllUsers`);

      setUsers(res?.data?.result?.userList || []);

    } catch (error) {
      errorHandler(error);
    }
  };
// DELETE USER
const deleteUser = async (_id) => {
  try {

    const res = await axios.post(`${BACKEND_URL_User}deleteUser`, {
      id: _id
    });

    if (res?.data?.status) {

      alert("User deleted successfully");
      fetchUsers();

    } else {

      alert(res?.data?.message || "Delete failed");

    }

  } catch (error) {
    errorHandler(error);
  }
};

  // STATUS TOGGLE
  const changeStatus = async (id, currentStatus) => {

    try {

      const newStatus = currentStatus === "1" ? "0" : "1";

      const res = await axios.post(`${BACKEND_URL_user}changeStatus`, {
        id: id,
        status: newStatus
      });

      if (res.data.status) {
        fetchUsers();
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
                <h4 className="card-title mb-0">User Listing</h4>
                <Link to="/adduser">
                  <button className="btn btn-primary">
                    Add User
                  </button>
                </Link>
              </div>
              <div className="table-responsive">

                <table className="table table-hover table-bordered">

                  <thead className="thead-dark">

                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>Status</th>
                      <th width="150">Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {users.length > 0 ? (

                      users.map((user, index) => (

                        <tr key={user._id}>

                          <td>{index + 1}</td>

                          <td>{user.name}</td>

                          <td>{user.email}</td>

                          <td>{user.mobile}</td>

                          <td>

                            <div className="form-check form-switch">

                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={user.status === "1"}
                                onChange={() =>
                                  changeStatus(user._id, user.status)
                                }
                              />

                              <label className="form-check-label ms-2">

                                {user.status === "1"
                                  ? "Active"
                                  : "Inactive"}

                              </label>

                            </div>

                          </td>

                          <td>

                            <Link
                              to={`/editUser/${user._id}`}
                              className="btn btn-primary btn-sm"
                            >
                              <i className="fa fa-pencil"></i>
                            </Link>

                            <button
                              onClick={() => deleteUser(user._id)}
                              className="btn btn-danger btn-sm ms-2"
                            >
                              <i className="fa fa-trash"></i>
                            </button>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>

                        <td colSpan="6" className="text-center">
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

    </Layout>

  );
}