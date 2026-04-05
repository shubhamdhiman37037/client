import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, Toast } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Lock, LogOut, User } from "react-feather";
import Swal from "sweetalert2";
const IMAGE_URL = import.meta.env.VITE_BASE_URL;

function Navbar() {
  const dispatch = useDispatch();
  const state = useSelector((state) => state.user);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("user");
    const userdata = JSON.parse(auth);
    setUser(userdata);
  }, []);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Are you sure you want to log out?",
      showCancelButton: true,
      confirmButtonColor: "#8268cf",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, log out",
    });
    if (result.isConfirmed) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/login");
      Toast.dismiss();
    }
  };

  const handleToggle = () => {
  const sidebar = document.querySelector(".main-menu");
  sidebar.classList.toggle("menu-open");
  document.body.classList.toggle("menu-expanded");
  };

  return (
    <>
      <nav className="header-navbar navbar navbar-expand-lg align-items-center floating-nav navbar-light navbar-shadow container-xxl">
        <div className="navbar-container d-flex content">
          <div className="bookmark-wrapper d-flex align-items-center">
            <ul className="nav navbar-nav d-xl-none">
              <li className="nav-item">
                <span className="nav-link menu-toggle" onClick={handleToggle}>
                <i className="ph ph-list open_menu"></i>
                </span>
              </li>
            </ul>
            <ul className="nav navbar-nav">
              <li className="nav-item d-none d-lg-block">
                <Link className="nav-link bookmark-star">
                  <i className="ficon text-warning" data-feather="star" />
                </Link>
                <div className="bookmark-input search-input">
                  <div className="bookmark-input-icon">
                    <i data-feather="search" />
                  </div>
                  <input
                    className="form-control input"
                    type="text"
                    placeholder="Bookmark"
                    tabIndex={0}
                    data-search="search"
                  />
                  <ul className="search-list search-list-bookmark" />
                </div>
              </li>
            </ul>
          </div>
          <ul className="nav navbar-nav align-items-center ms-auto">
            <li className="nav-item dropdown dropdown-user">
              <Dropdown align="end">
                <Dropdown.Toggle
                  as="a"
                  className="nav-link dropdown-toggle dropdown-user-link"
                  id="dropdown-user"
                >
                  <div className="user-nav d-sm-flex d-none">
                    <span className="user-name fw-bolder">
                      {user?.name || "Guest"}
                    </span>
                    <span className="user-status">
                      {user?.role === 1 ? "Admin" : "User"}
                    </span>
                  </div>
                  <span className="avatar">
                    <img
                      className="round"
                      src={ user?.image ? `${IMAGE_URL}${user?.image}` : "default-avatar.png"}               
                      alt="avatar"
                      height={40}
                      width={40}
                    />
                    <span className="avatar-status-online" />
                  </span>
                </Dropdown.Toggle>
                <Dropdown.Menu
                  style={{ marginLeft: "-8px", marginRight: "-8px" }}
                >
                  <Dropdown.Item as={Link} to="/view-profile">
                    <User className="" /> Profile
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/change-password">
                    <Lock className="" /> Change Password
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout}>
                    <LogOut className="" /> Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
