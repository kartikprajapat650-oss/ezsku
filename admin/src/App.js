import { ToastContainer } from "react-toastify";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./components/User/User";
import ForgetPassword from "./components/forget";
import VerifyOtp from "./components/verifyOtp";
import ResetPassword from "./components/resetPassword";
import Category from "./components/category.jsx/category";
import Product from "./components/product.jsx/product";
import AddUser from "./components/User/AddUser";
import EditUser from "./components/User/EditUser";
import AddCategory from "./components/category.jsx/Addcategory";
import Addproduct from "./components/product.jsx/Addproduct";
import EditCategory from "./components/category.jsx/EditCategory";
import Order from "./components/order.jsx/order";
import AddOrder from "./components/order.jsx/Addorder";
import AdminProfile from "./components/Adminprofile";
import DeleteOrder from "./components/order.jsx/deleteorder";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user" element={<User />} />
          <Route path="/AdminProfile" element={<AdminProfile />} />
          <Route path="/category" element={<Category />} />
          <Route path="/product" element={<Product />} />
          <Route path="/order" element={<Order />} />
          <Route path="/AddOrder" element={<AddOrder />} />
          <Route path="/deleteOrder" element={<DeleteOrder />} />
          <Route path="/forgetPassword" element={<ForgetPassword />} />
          <Route path="/verifyotp" element={<VerifyOtp />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/AddUser" element={<AddUser />} />
          <Route path="/editUser" element={<EditUser />} />
          <Route path="/AddCategory" element={<AddCategory />} />
          <Route path="/Addproduct" element={<Addproduct />} />
          <Route path="/editCategory" element={<EditCategory />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer theme="dark" position="top-right" autoClose={2000} />
    </>
  );
}

export default App;