import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";

export default function Sidebar() {
  return (
    <div className="left-sidebar">
      {/* Sidebar scroll*/}
      <div className="scroll-sidebar">
        {/* Sidebar navigation*/}
        <nav className="sidebar-nav">
          <ul id="sidebar-menu">
            <li>
              <Link className="nav-btn" to="/dashboard" aria-expanded="false">
                <i className="fa fa-tachometer" />
                <span className="hide-menu">Dashboard</span>
              </Link>
            </li>
            <li>
              <Link className="nav-btn" to="/user" aria-expanded="false">
                <i className="fa fa-users" />
                <span className="hide-menu">User</span>
              </Link>
            </li>
            <li>
              <Link className="nav-btn" to="/category" aria-expanded="false">
                <i className="fa fa-bars" />
                <span className="hide-menu">Category</span>
              </Link>
            </li>
             <li>
              <Link className="nav-btn" to="/product" aria-expanded="false">
                <i className="fa fa-bars" />
                <span className="hide-menu">Product</span>
              </Link>
            </li>
             <li>
              <Link className="nav-btn" to="/order" aria-expanded="false">
                <i className="fa fa-bars" />
                <span className="hide-menu"> Order</span>
              </Link>
            </li>
          </ul>
        </nav>
        {/* End Sidebar navigation */}
      </div>
      {/* End Sidebar scroll*/}
    </div>
  );
}
