import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  // Children is a special prop for HTML specific content
  return (
    <div id="main-wrapper">
      <Header />
      <Sidebar />
      {children}
    </div>
  );
}
